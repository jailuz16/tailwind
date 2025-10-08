# Dockerfile
FROM nginx:alpine

# Define el directorio de trabajo
WORKDIR /usr/share/nginx/html

# Limpia el contenido por defecto de Nginx
RUN rm -rf ./*

# Copia tus archivos de la app
COPY . .

# Copia la configuración personalizada de Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expone el puerto 80
EXPOSE 80

# Comando de inicio
CMD ["nginx", "-g", "daemon off;"]
