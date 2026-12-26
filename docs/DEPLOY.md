# Going live on eritreanparentslc.ca (HostGator)

The domain and hosting are EPLC's own (HostGator, cPanel https://gsf.websitewelcome.com:2083, user `eritreanpare`).
The new site replaces what is in the domain's folder today; the domain and DNS stay as they are.

Plan (to do only when Jacques says go live):
1. Look (read-only) in cPanel → File Manager which folder serves eritreanparentslc.ca, and download a backup of it.
2. Create an FTP account limited to that folder (cPanel → FTP Accounts), Jacques types the password himself.
3. Add the GitHub secrets FTP_SERVER (host only), FTP_USERNAME, FTP_PASSWORD (Jacques types them in GitHub himself) and
   add the studio deploy workflow (`deploy.yml`, as in jacquesmofa/ACCAH): build → find the upload folder → FTPS upload →
   live check of every sitemap address.
4. Check the live site in the built-in browser in all four languages and on a phone.

## Done 26 Dec 2026
All four steps done: public_html backed up (artifact server-backup-1), FTP account deploy@eritreanparentslc.ca (public_html only), secrets set by Jacques, first upload checked live: 48 pages answer 200, old addresses forward with 301, unknown pages 404.
