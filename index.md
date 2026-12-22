---
title: Monkey Crypto Lessons
subtitle: A hands-on introduction to cryptography for CTF players
---

Welcome! This is a free, hands-on course on **cryptography for Capture-The-Flag (CTF) players**.

You need some Python and **no** previous cryptography. Each lesson is a Jupyter notebook that mixes a bit of theory
with code you run, and ends with challenges that look like real Capture-The-Flag problems. They run on your machine,
with fake `monkey{...}` flags.

:::{tip} How to use this site
Every lesson has **Open in Colab** and **Binder** buttons at the top, so you can run it in your browser with no setup.
Solutions are hidden behind dropdowns: try the exercise first!
:::

## Lessons

::::{grid} 1 2 2 2

:::{card} 00 · Welcome
:link: notebooks/00_intro/00_intro.ipynb
Course overview, setup, the crypto toolbox, and how a CTF challenge looks.
:::

:::{card} 01 · Encodings & XOR
:link: notebooks/01_basics/01_basics.ipynb
Bytes, hex, base64, big integers. XOR properties, single-byte and repeating-key XOR.
:::

:::{card} 02 · AES modes of operation
:link: notebooks/02_aes_modes/02_aes_modes.ipynb
ECB, CBC, CFB, OFB, CTR by hand. ECB oracle, CBC bit-flipping, OFB symmetry, keystream reuse.
:::

:::{card} 03 · Modular arithmetic & RSA
:link: notebooks/03_modular/03_modular_arithmetic.ipynb
`pow`, gcd, inverses, Euler's theorem, textbook RSA and the Chinese Remainder Theorem.
:::

:::{card} 04 · RSA keys & signatures
:link: notebooks/04_rsa_keys/04_rsa_keys_signatures.ipynb
PEM/DER/OpenSSH key files, hash functions, signing and verifying, forging textbook signatures.
:::

:::{card} 05 · Attacking RSA
:link: notebooks/05_rsa_attacks/05_rsa_attacks.ipynb
Small $n$, Fermat, shared primes, small $e$, Håstad, Wiener, common modulus.
:::

:::{card} 06 · Diffie–Hellman
:link: notebooks/06_diffie_hellman/06_diffie_hellman.ipynb
Key exchange, discrete logs (BSGS, Pohlig–Hellman), man-in-the-middle.
:::

:::{card} 07 · Randomness & PRNGs
:link: notebooks/07_prng/07_prng.ipynb
Breaking LCGs and the Mersenne Twister, guessable seeds, what a CSPRNG is.
:::

::::

## Slides

The lecture slides are available as PDFs on the [slides page](slides.md).

## Run it locally

```bash
git clone https://github.com/MicheleScarlata/Unito_MonkeyCryptoLessons.git
cd Unito_MonkeyCryptoLessons
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
jupyter lab
```

:::{tip} VS Code
**VS Code is a valid, and suggested, alternative to `jupyter lab`:** install the *Python* and *Jupyter* extensions, open the folder, open any `.ipynb` file and pick the `.venv` interpreter as the kernel (top right, *Select Kernel*).
:::

## Credits and license

Written by **Michele Scarlata**.
Many exercises are local re-creations of classic [CryptoHack](https://cryptohack.org) challenges (with our own keys and
flags). Go solve the originals there!

Text and notebooks are licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), and code under the
[MIT license](https://opensource.org/licenses/MIT). Spotted a mistake? [Open an issue](https://github.com/MicheleScarlata/Unito_MonkeyCryptoLessons/issues).
