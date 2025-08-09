
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const GET: RequestHandler = async ({url}) => {
    const wishlistUrl = url.searchParams.get('wishlist');
	const wishlistCards = await fetchCardsFromList(wishlistUrl!);
	const stockUrl = url.searchParams.get('stock');
	const stockCards = await fetchCardsFromList(stockUrl!);

	return json(makeMatches(wishlistCards, stockCards));
};

async function fetchCardsFromList(url: string) {
	const listId = url?.split('decks/')[1]?.split('/')[0];
	const listApiUrl = `https://archidekt.com/api/decks/${listId}/cards/`;
	return fetch(listApiUrl).then(response => response.json())
}

enum MatchKind {
	Exact = 'exact',
	VersionMismatch = 'version_mismatch',
	FoilMismatch = 'foil_mismatch',
	NoMatch = 'no_match'
}

type CardVersion = {
	edition: string;
	foil: boolean;
}

type Match = {
	name: string;
	wishlistVersion: CardVersion;
	stockVersion: CardVersion;
	kind: MatchKind;
}

function makeMatches(wishlistCards: any[], stockCards: any[]): Match[] {
	const matches: Match[] = [];
	for (const wishlistCard of wishlistCards) {
		const match = stockCards.find(stockCard => stockCard.card.oracleCard.id === wishlistCard.card.oracleCard.id);
		if (match) {
			matches.push({
				name: wishlistCard.card.oracleCard.name,
				wishlistVersion: {edition: wishlistCard.card.edition.editioncode, foil: wishlistCard.modifier === 'foil'},
				stockVersion: {edition: match.card.edition.editioncode, foil: match.modifier === 'foil'},
				kind: getMatchKind(wishlistCard, match)
			});
		}
	}
	return matches;
}

function getMatchKind(wishlistCard: any, stockCard: any): MatchKind {
	if (wishlistCard.card.oracleCard.id !== stockCard.card.oracleCard.id) {
		return MatchKind.NoMatch;
	}
	if (wishlistCard.card.edition.editioncode !== stockCard.card.edition.editioncode) {
		return MatchKind.VersionMismatch;
	}
	if (wishlistCard.modifier !== stockCard.modifier) {
		return MatchKind.FoilMismatch;
	}
	return MatchKind.Exact;
}
