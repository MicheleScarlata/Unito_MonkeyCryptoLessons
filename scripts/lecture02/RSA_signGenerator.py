from Crypto.PublicKey import RSA
import hashlib
import random

# -------------------------
# Step 1 — Generate keypairs
# -------------------------

users = {}

for name in ["Alice", "Boris", "CiccioPeppe", "DarioMoccia", "Emanuele", "Francesco", "Goku", "Helga", "Idilio", "Loris", "MicheleMircoMatteo", "Nadia", "Oscar", "Paolo", "Quintorius", "Roberto", "Sofia", "Tommaso", "Ugo", "Vittorio", "WalterWhite", "Xavier", "Yvonne", "Zeno"]:
    key = RSA.generate(2048)
    users[name] = key

# -------------------------
# Step 2 — Choose signer
# -------------------------

signer = random.choice(list(users.keys()))

# -------------------------
# Step 3 — Message
# -------------------------

message = b"RSA signatures are fun! Can you guess who signed this message? :)"

# -------------------------
# Step 4 — Sign message
# -------------------------

h = hashlib.sha256(message).digest()
# Note: parameters d and n are from the key of the signer, and are used to generate the signature
s = pow(int(h.hex(),16), users[signer].d, users[signer].n)

# -------------------------
# Step 5 — Output exercise
# -------------------------
filename = "RSA_sign.txt"

with open(filename, "w") as f:
    f.write("\n==== EXERCISE DATA ====\n")

    f.write("Message:\n")
    f.write(message.decode() + "\n")

    f.write("\nSignature (hex):")
    f.write(hex(s))

    for name, key in users.items():
        f.write(f"\n{name} public key:\n")
        f.write(key.publickey().export_key().decode())