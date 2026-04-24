#include <algorithm>
#include <vector>

#include "rules.h"

class Validation {
	public:
		static bool isValidSet(const std::vector<int>& cardIds, int reqSize) {
			if (cardIds.size() < (size_t)reqSize) return false;


			int firstRank = getCardDetails(cardIds[0]).rank;
			bool suitsFound[4] = {false, false, false, false};

			for (int id :cardIds) {
				Card current = getCardDetails(id);

				if (current.rank != firstRank) return false;
				if (suitsFound[current.suit]) return false;
				suitsFound[current.suit] = true;
			}
			return true;
		}

		static bool isVaildRun( std::vector<int>& cardIds, int reqSize) {
			if (cardIds.size() < (size_t)reqSize) return false;

			std::sort(
				cardIds.begin(),
				cardIds.end(),
				[](int a, int b) {
					return getCardDetails(a).rank < getCardDetails(b).rank;
				}
			);

			Card first = getCardDetails(cardIds[0]);
			for (size_t i = 1; i < cardIds.size(); i++) {
				Card current = getCardDetails(cardIds[i]);
				if (current.rank != getCardDetails(cardIds[i-1]).rank + 1) return false;
				if (current.suit != first.suit) return false;
			}
			return true;
		}

		static bool vaildatePhase(int phaseIndex, const std::vector<std::vector<int>>& groups) {
			if (phaseIndex < 0 || phaseIndex > 8) return false;

			const Phase& p = ALL_PHASES[phaseIndex];

			if (groups.size() != (size_t)(p.setsNeeded + p.runsNeeded)) return false;

			int setsToFind = p.setsNeeded;
			int runsToFind = p.runsNeeded;

			for (const auto& current : groups) {
				bool found = false;

				if (setsToFind > 0 && isValidSet(current, p.setSize)) {
					setsToFind--;
					found = true;
				} else if (runsToFind > 0 && isVaildRun(const_cast<std::vector<int>&>(current), p.runSize)) {
					runsToFind--;
					found = true;
				}

				if (!found) return false;
			}

			return (setsToFind == 0 && runsToFind == 0);
		}
};
