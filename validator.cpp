#include <iostream>
#include <string>
#include <cctype>

int main(int argc, char *argv[])
{
    if (argc < 2)
        return 1;
    std::string pwd = argv[1];
    bool upper = false, digit = false;

    if (pwd.length() < 8)
    {
        std::cout << "Weak";
        return 0;
    }
    for (char c : pwd)
    {
        if (isupper(c))
            upper = true;
        if (isdigit(c))
            digit = true;
    }

    if (upper && digit)
        std::cout << "Strong";
    else
        std::cout << "Weak";
    return 0;
}