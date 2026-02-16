# Etapa 1: Construcción de la aplicación Angular
FROM node:lts-alpine AS build

# Establece el directorio de trabajo
WORKDIR /app

# Instala Angular CLI globalmente
RUN npm install -g @angular/cli

# Copia el archivo package.json y package-lock.json
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el resto del código fuente
COPY . .

# Construye la aplicación para producción con la URL de despliegue correcta
RUN ng build --configuration=production --deploy-url=/web-app/v1/dataencryption/

# Etapa 2: Servir la aplicación con Nginx
FROM nginx:latest

# Copia la configuración de Nginx
COPY ./nginx.conf /etc/nginx/nginx.conf
COPY ./mime.types /etc/mime.types
COPY ./mime.types /etc/nginx/mime.types

# Copia los archivos construidos desde la etapa de construcción
COPY --from=build /app/dist/security.web.app.data-encryption /usr/share/nginx/html

# Expone el puerto 80
EXPOSE 80

# Comando para iniciar Nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]
