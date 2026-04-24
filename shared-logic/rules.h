#ifndef KLOPFEN_RULES_H
#define KLOPFEN_RULES_H


struct Card {
	int rank; //0->2, 1->3,..., 9->Bube, 10->Dame
	int suit; //0->Kreuz, 1->Pik, 2->Herz, 3->Karo
};

inline Card getCardDetails(int cardId) {
	int normId = cardId % 52;
	return {normId % 13, normId / 13};
}

struct Phase {
	int setsNeeded; //Anzahl der Sets
	int setSize; //Größe der Sets
	int runsNeeded; //Anzahl der Straßen
	int runSize; //Länge der Straßen
	int knocksPerPlayer; //Anzahl der Klopfer pro runde
};

const Phase ALL_PHASES[] = {
	{2,3,0,0,3},
	{1,3,1,4,3},
	{0,0,3,4,3},
	{3,3,0,0,3},
	{2,3,1,4,3},
	{1,4,1,7,3},
	{3,4,0,0,3},
	{1,3,2,5,3},
	{0,0,3,5,4}
};


#endif //KLOPFEN_RULES_H
