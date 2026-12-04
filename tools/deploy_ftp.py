"""Upload the release in src/ to InfinityFree htdocs/ over FTP.

Usage:  python tools/deploy_ftp.py
The FTP password is asked for interactively and is never stored or printed.
Host and username come from the InfinityFree panel: Account -> FTP Details.
"""
import ftplib
import getpass
import os
import sys

HOST = "ftpupload.net"
USER = "if0_43611968"
REMOTE_ROOT = "/htdocs"
SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src")


def connect(password):
    # Prefer an encrypted connection; plain FTP only with explicit consent.
    try:
        ftp = ftplib.FTP_TLS(HOST, timeout=30)
        ftp.login(USER, password)
        ftp.prot_p()
        print("Connected with TLS.")
        return ftp
    except ftplib.error_perm as error:
        # 530 = wrong username/password; switching to plain FTP would not help.
        sys.exit(f"Login rejected: {error}. Check the password in Account -> FTP Details "
                 "(new accounts can take a few minutes before FTP accepts it).")
    except ftplib.all_errors as error:
        print(f"TLS connection failed: {error}")
        answer = input("Continue over UNENCRYPTED FTP? The password is sent in clear text. [y/N] ")
        if answer.strip().lower() != "y":
            sys.exit("Aborted.")
    ftp = ftplib.FTP(HOST, timeout=30)
    ftp.login(USER, password)
    return ftp


def ensure_dir(ftp, path):
    try:
        ftp.mkd(path)
    except ftplib.error_perm:
        pass  # already exists


def upload(ftp):
    count = 0
    for root, _dirs, files in os.walk(SRC):
        rel = os.path.relpath(root, SRC).replace(os.sep, "/")
        remote_dir = REMOTE_ROOT if rel == "." else f"{REMOTE_ROOT}/{rel}"
        ensure_dir(ftp, remote_dir)
        for name in sorted(files):
            with open(os.path.join(root, name), "rb") as fh:
                ftp.storbinary(f"STOR {remote_dir}/{name}", fh)
            count += 1
            print(f"  uploaded {remote_dir}/{name}")
    return count


def main():
    password = getpass.getpass(f"FTP password for {USER}@{HOST}: ")
    ftp = connect(password)
    try:
        total = upload(ftp)
    finally:
        ftp.quit()
    print(f"Done: {total} files uploaded to {REMOTE_ROOT}/")


if __name__ == "__main__":
    main()
