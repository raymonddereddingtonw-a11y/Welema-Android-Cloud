#include <openssl/sha.h>
#include <array>
#include <iostream>
#include <iomanip>
#include <string>

std::array<unsigned char, 32> sha256d(const std::string& data) {
    std::array<unsigned char, 32> first{};
    std::array<unsigned char, 32> second{};

    SHA256(
        reinterpret_cast<const unsigned char*>(data.data()),
        data.size(),
        first.data()
    );

    SHA256(first.data(), first.size(), second.data());

    return second;
}

int main() {
    const auto hash = sha256d("WELEMA MINING GENESIS");

    std::cout << "WELEMA HASH LAB\n";
    std::cout << "SHA-256d: ";

    for (const auto byte : hash) {
        std::cout << std::hex
                  << std::setw(2)
                  << std::setfill('0')
                  << static_cast<int>(byte);
    }

    std::cout << "\n";
    return 0;
}
