
#include <iostream>
#include <vector>
#include <algorithm>
#include <string>
using namespace std;

struct Scholarship {
    int id;
    string name;
    string country;
    double minGpa;
    double funding;
};

bool compareFunding(const Scholarship& a, const Scholarship& b) {
    return a.funding > b.funding;
}

int main() {

    vector<Scholarship> scholarships = {
        {1, "Global STEM Excellence Award", "Italy", 4.0, 8000},
        {2, "Future Engineers Scholarship", "Germany", 3.5, 6000},
        {3, "Central Europe Merit Grant", "Hungary", 3.2, 4500},
        {4, "International Science Bursary", "France", 4.2, 10000},
        {5, "Emerging Leaders Award", "Malaysia", 3.0, 3000},
        {6, "Emerging Leaders Award", "United States", 5.0, 10000}
    };

    // Sorting by funding (highest to lowest)
    sort(scholarships.begin(), scholarships.end(), compareFunding);

    cout << "Scholarships Sorted by Funding:\n\n";

    for (const Scholarship& s : scholarships) {
        cout << "ID: " << s.id << endl;
        cout << "Name: " << s.name << endl;
        cout << "Country: " << s.country << endl;
        cout << "Funding: $" << s.funding << endl;
        cout << "-------------------------\n";
    }

    return 0;
}
