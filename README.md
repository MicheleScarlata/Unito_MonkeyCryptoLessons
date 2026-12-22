# 🐒 Monkey Crypto Lessons

A hands-on introduction to **cryptography for CTF players**, built around runnable Jupyter notebooks.

📖 **Read it online:** https://michelescarlata.github.io/Unito_MonkeyCryptoLessons/

| # | Lesson | Topics |
|---|--------|--------|
| 00 | [Welcome](notebooks/00_intro/00_intro.ipynb) | course overview, setup, the crypto toolbox |
| 01 | [Encodings & XOR](notebooks/01_basics/01_basics.ipynb) | bytes, hex, base64, big integers, XOR tricks |
| 02 | [AES modes of operation](notebooks/02_aes_modes/02_aes_modes.ipynb) | ECB, CBC, CFB, OFB, CTR and their attacks |
| 03 | [Modular arithmetic & RSA](notebooks/03_modular/03_modular_arithmetic.ipynb) | `pow`, inverses, Euler, textbook RSA, CRT |
| 04 | [RSA keys & signatures](notebooks/04_rsa_keys/04_rsa_keys_signatures.ipynb) | PEM/DER/SSH keys, hashes, signatures |
| 05 | [Attacking RSA](notebooks/05_rsa_attacks/05_rsa_attacks.ipynb) | small n, Fermat, shared primes, Håstad, Wiener, common modulus |
| 06 | [Diffie–Hellman](notebooks/06_diffie_hellman/06_diffie_hellman.ipynb) | key exchange, BSGS, Pohlig–Hellman, MITM |
| 07 | [Randomness & PRNGs](notebooks/07_prng/07_prng.ipynb) | LCG, Mersenne Twister, time seeds, CSPRNGs |

Slides (PDF) are in [`slides/`](slides/).

## Run the notebooks

Each notebook has **Open in Colab** and **Binder** buttons. To run locally:

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
jupyter lab
```

**VS Code is a valid, and suggested, alternative to `jupyter lab`:** install the *Python* and *Jupyter* extensions, open the folder, open any `.ipynb` file and pick the `.venv` interpreter as the kernel (top right, *Select Kernel*).

The exercises are self-contained: every "challenge server" is simulated inside the notebook with a random key and a
fake `monkey{...}` flag. Solutions are collapsed. Try first!

## Build the website locally

The site is built with [MyST / Jupyter Book 2](https://mystmd.org) (needs Node.js ≥ 18):

```bash
source .venv/bin/activate           # the notebooks run during the build
npx mystmd start --execute          # live preview at http://localhost:3000
npx mystmd build --html --execute   # static build in _build/html
```

Notebooks are stored **without outputs** in git; the build runs them, so the site always shows fresh results.

Pushing to `main` deploys it to GitHub Pages through [`.github/workflows/pages.yml`](.github/workflows/pages.yml).

## Credits

Written by **Michele Scarlata**. This material is published as an improved version of the cryptography lectures I gave at the University of Turin (UniTo) for the CyberChallenge.IT students in 2026.
Many exercises are local re-creations of classic [CryptoHack](https://cryptohack.org) challenges: go and solve the
originals there. Diagrams are our own (TikZ).

## License

- Text, notebooks, slides and figures: [CC BY 4.0](LICENSE-CONTENT)
- Code (code cells and scripts): [MIT](LICENSE)
