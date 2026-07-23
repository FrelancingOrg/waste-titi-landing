FROM nginx:alpine

# Copier les fichiers statiques
COPY . /usr/share/nginx/html

# Config nginx pour servir les APKs avec le bon Content-Type
RUN printf 'server {\n\
    listen 80;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
\n\
    # Forcer le téléchargement des APKs\n\
    location ~* \\.apk$ {\n\
        add_header Content-Disposition "attachment";\n\
        add_header Content-Type "application/vnd.android.package-archive";\n\
    }\n\
\n\
    location / {\n\
        try_files $uri $uri/ /index.html;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80
