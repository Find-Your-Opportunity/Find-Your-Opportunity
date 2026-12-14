#include <iostream>
#include <vector>
#include <algorithm>
#include <string>
using namespace std;

struct Scholarship {
    int id;
    string name;
    string country;
    string programs;
    double minGpa;   // out of 5.0
    double minCgpa;  // out of 4.0
    double funding;  // estimated annual USD equivalent
};

// Sorting: highest funding first.
bool compareFunding(const Scholarship& a, const Scholarship& b) {
    return a.funding > b.funding;
}

// Binary Search: scholarship ID lookup.
// The vector must be sorted by ID before calling this function.
int binarySearchById(const vector<Scholarship>& data, int target) {
    int low = 0, high = static_cast<int>(data.size()) - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (data[mid].id == target) return mid;
        if (data[mid].id < target) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    vector<Scholarship> scholarships = {
        {1,  "Fulbright Foreign Student Program",          "USA",     "Master's/PhD",            4.2, 3.4, 45000},
        {2,  "Berea College Scholarship",                  "USA",     "Bachelor's",              4.3, 3.3, 42000},
        {3,  "Chevening Scholarship",                      "UK",      "Master's",                4.0, 3.2, 40000},
        {4,  "Commonwealth Scholarship",                   "UK",      "Master's/PhD",            4.2, 3.5, 38000},
        {5,  "Lester B. Pearson International Scholarship",  "Canada",  "Bachelor's",              4.7, 3.7, 50000},
        {6,  "UBC International Scholars Program",         "Canada",  "Bachelor's",              4.5, 3.5, 44000},
        {7,  "DAAD Scholarship",                           "Germany", "Master's/PhD",            4.0, 3.2, 16000},
        {8,  "Deutschlandstipendium",                      "Germany", "Bachelor's/Master's",     4.0, 3.2, 4000},
        {9,  "Danish Government Scholarship",              "Denmark", "Master's",                4.1, 3.3, 18000},
        {10, "Erasmus Mundus Joint Master (Denmark)",      "Denmark", "Master's",                4.2, 3.4, 26000},
        {11, "University of Helsinki Scholarship",         "Finland", "Bachelor's/Master's",     4.1, 3.3, 19500},
        {12, "Aalto University Scholarship",               "Finland", "Bachelor's/Master's",     4.1, 3.3, 17000},
        {13, "DSU Regional Scholarship",                   "Italy",   "Bachelor's/Master's",     3.5, 2.8, 11000},
        {14, "MAECI Scholarship",                          "Italy",   "Master's/PhD",            4.0, 3.2, 13000},
        {15, "Stipendium Hungaricum",                      "Hungary", "Bachelor's/Master's/PhD", 3.8, 3.0, 14000},
        {16, "Erasmus Mundus Joint Master (Hungary)",      "Hungary", "Master's",                4.1, 3.3, 25000},
        {17, "Eiffel Excellence Scholarship",              "France",  "Master's/PhD",            4.3, 3.5, 18500},
        {18, "France Excellence Scholarship",              "France",  "Bachelor's/Master's/PhD", 4.0, 3.2, 14500},
        {19, "MEXT Scholarship",                           "Japan",   "Bachelor's/Master's/PhD", 4.0, 3.2, 20000},
        {20, "JASSO Scholarship",                          "Japan",   "Bachelor's/Master's/PhD", 3.6, 2.9, 7500}
    };

    double studentGpa, studentCgpa;
    string targetProgram;

    cout << "=== Find Your Opportunity — Scholarship System ===\n";
    cout << "Enter your GPA (out of 5.0): ";
    cin >> studentGpa;
    cout << "Enter your CGPA (out of 4.0): ";
    cin >> studentCgpa;
    cout << "Enter program (Bachelor's / Master's / PhD / Any): ";
    cin >> targetProgram;

    cout << "\nEligible scholarships:\n";
    bool found = false;
    for (const Scholarship& s : scholarships) {
        bool programMatch = (targetProgram == "Any" || s.programs.find(targetProgram) != string::npos);
        bool gradeMatch = (studentGpa >= s.minGpa && studentCgpa >= s.minCgpa);
        if (programMatch && gradeMatch) {
            cout << "- [" << s.id << "] " << s.name << " | " << s.country
                 << " | " << s.programs
                 << " | Est. Funding: $" << s.funding << '\n';
            found = true;
        }
    }
    if (!found) {
        cout << "No scholarship matched the entered GPA, CGPA, and program.\n";
    }

    // Sorting demonstration.
    sort(scholarships.begin(), scholarships.end(), compareFunding);
    cout << "\nTop 5 scholarships by estimated funding (high to low):\n";
    for (size_t i = 0; i < 5 && i < scholarships.size(); ++i) {
        cout << i + 1 << ". " << scholarships[i].name << " (" << scholarships[i].country
             << ") - $" << scholarships[i].funding << '\n';
    }

    // Binary search demonstration: sort by ID first.
    sort(scholarships.begin(), scholarships.end(),
         [](const Scholarship& a, const Scholarship& b) { return a.id < b.id; });

    int searchId;
    cout << "\nEnter scholarship ID to search (1-20): ";
    cin >> searchId;
    int index = binarySearchById(scholarships, searchId);
    if (index != -1) {
        cout << "Found: " << scholarships[index].name
             << " (" << scholarships[index].country << ", " << scholarships[index].programs << ")\n";
    } else {
        cout << "Scholarship ID not found.\n";
    }

    cout << "\nAlgorithm demonstration completed.\n";
    return 0;
}
