
import string

# ==========================================
# ADVANCED PASSWORD STRENGTH ANALYZER
# Cyber Security Internship - Task 1
# ==========================================

def display_header():
    print("\n" + "=" * 50)
    print("       ADVANCED PASSWORD STRENGTH ANALYZER")
    print("=" * 50)
    print("       Cyber Security Project")
    print("=" * 50)


def check_length(password):
    if len(password) >= 12:
        return 2, "Excellent password length"
    elif len(password) >= 8:
        return 1, "Good password length"
    else:
        return 0, "Password should contain at least 8 characters"


def check_uppercase(password):
    if any(c.isupper() for c in password):
        return 1, "Uppercase letters found"
    return 0, "Add uppercase letters (A-Z)"


def check_lowercase(password):
    if any(c.islower() for c in password):
        return 1, "Lowercase letters found"
    return 0, "Add lowercase letters (a-z)"


def check_numbers(password):
    if any(c.isdigit() for c in password):
        return 1, "Numbers found"
    return 0, "Add numbers (0-9)"


def check_special(password):
    if any(c in string.punctuation for c in password):
        return 1, "Special characters found"
    return 0, "Add special characters (@, #, !)"


def check_unique(password):
    if len(password) == 0:
        return 0, "Password is empty"

    ratio = len(set(password)) / len(password)

    if ratio >= 0.7:
        return 1, "Good character variety"
    return 0, "Avoid excessive repeated characters"


def check_repeated(password):
    for i in range(len(password) - 2):
        if password[i] == password[i + 1] == password[i + 2]:
            return False

    return True


def check_sequence(password):
    sequences = [
        "123", "234", "345", "456",
        "567", "678", "789",
        "abc", "bcd", "cde",
        "xyz", "qwe", "asd"
    ]

    lower_password = password.lower()

    for seq in sequences:
        if seq in lower_password:
            return False

    return True


def check_common_password(password):
    common_passwords = [
        "password",
        "password123",
        "12345678",
        "qwerty123",
        "admin123",
        "welcome123",
        "iloveyou"
    ]

    return password.lower() not in common_passwords


def calculate_entropy(password):
    charset = 0

    if any(c.islower() for c in password):
        charset += 26

    if any(c.isupper() for c in password):
        charset += 26

    if any(c.isdigit() for c in password):
        charset += 10

    if any(c in string.punctuation for c in password):
        charset += len(string.punctuation)

    if charset == 0:
        return 0

    import math
    entropy = len(password) * math.log2(charset)

    return round(entropy, 2)


def analyze_password(password):

    score = 0
    suggestions = []

    print("\n--------- PASSWORD CHECKING ---------")

    checks = [
        check_length(password),
        check_uppercase(password),
        check_lowercase(password),
        check_numbers(password),
        check_special(password),
        check_unique(password)
    ]

    for points, message in checks:
        print("[+]" if points else "[-]", message)
        score += points

        if points == 0:
            suggestions.append(message)

    print("\n--------- SECURITY CHECKING ---------")

    if check_repeated(password):
        print("[+] No excessive repeated characters")
        score += 1
    else:
        print("[-] Excessive repeated characters found")
        suggestions.append("Avoid three or more repeated characters")

    if check_sequence(password):
        print("[+] No common sequences detected")
        score += 1
    else:
        print("[-] Common sequence detected")
        suggestions.append("Avoid predictable sequences")

    if check_common_password(password):
        print("[+] Not in the basic common-password list")
        score += 1
    else:
        print("[-] Common password detected")
        suggestions.append("Choose a less predictable password")

    return score, suggestions


def display_report(password, score, suggestions):

    max_score = 10
    percentage = (score / max_score) * 100

    entropy = calculate_entropy(password)

    print("\n" + "=" * 50)
    print("             FINAL SECURITY REPORT")
    print("=" * 50)

    print("Password Length :", len(password))
    print("Security Score  :", score, "/", max_score)
    print("Strength        :", round(percentage), "%")
    print("Estimated Entropy:", entropy, "bits")

    print("\n--------- PASSWORD STRENGTH ---------")

    if password.lower() in [
        "password", "password123", "12345678",
        "qwerty123", "admin123", "welcome123",
        "iloveyou"
    ]:
        print("Result: VERY WEAK")
    elif score <= 3:
        print("Result: WEAK")
    elif score <= 6:
        print("Result: MODERATE")
    elif score <= 8:
        print("Result: STRONG")
    else:
        print("Result: VERY STRONG")

    print("\n--------- SECURITY SUGGESTIONS ---------")

    if suggestions:
        for number, suggestion in enumerate(
            suggestions, start=1
        ):
            print(number, ".", suggestion)
    else:
        print("Excellent! All basic checks passed.")

    print("\n" + "=" * 50)
    print("       PASSWORD ANALYSIS COMPLETED")
    print("=" * 50)


def main():

    while True:

        display_header()

        print("\n1. Analyze Password")
        print("2. Exit")

        choice = input("\nEnter your choice: ")

        if choice == "1":

            password = input(
                "\nEnter a SAMPLE password for testing: "
            )

            if not password:
                print("Error: Password cannot be empty")
                continue

            score, suggestions = analyze_password(password)

            display_report(
                password, score, suggestions
            )

        elif choice == "2":
            print("\nThank you for using the analyzer!")
            break

        else:
            print("\nInvalid choice! Try again.")


# Program Execution
if __name__ == "__main__":
    main()
