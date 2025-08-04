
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

function makeMatches(wishlistCards: any[], stockCards: any[]) {
	const matches = [];
	for (const wishlistCard of wishlistCards) {
		const match = stockCards.find(stockCard => stockCard.card.oracleCard.name === wishlistCard.card.oracleCard.name);
		if (match) {
			matches.push({
				name: wishlistCard.card.oracleCard.name,
				wishlist: wishlistCard,
				stock: match
			});
		}
	}
	return matches;
}