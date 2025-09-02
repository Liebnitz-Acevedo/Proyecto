FROM node:16-alpine 

WORKDIR /app

COPY package.json /app

RUN npm install @coreui/react @coreui/coreui bootstrap --save export-from-json paginationjs --save react-toastify xlsx dateformat 

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
