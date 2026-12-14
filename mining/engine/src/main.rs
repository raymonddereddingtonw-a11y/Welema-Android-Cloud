use sha2::{Digest, Sha256};

fn sha256d(data: &[u8]) -> [u8; 32] {
    let first = Sha256::digest(data);
    let second = Sha256::digest(first);
    let mut result = [0u8; 32];
    result.copy_from_slice(&second);
    result
}

fn main() {
    println!("WELEMA MINING ENGINE");
    println!("Algorithm: SHA-256d");
    println!("Mode: CRYPTOGRAPHIC VALIDATION");

    let input = b"WELEMA MINING GENESIS";
    let hash = sha256d(input);

    println!("Test hash: {}", hex::encode(hash));
    println!("Mining status: NOT_CONFIGURED");
}
