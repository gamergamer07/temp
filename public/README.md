# Public web root

| File/folder | Contains | API | Depends on | Edit when |
|---|---|---|---|---|
| index.php | Front controller | HTTP entry point | app/bootstrap.php, Router | Changing boot routing |
| .htaccess | Apache rewrite and security headers | Apache rules | mod_rewrite | Changing public-server rules |
| assets/ | Browser CSS, JavaScript, data and language files | Static assets | Browser | Changing client assets |
