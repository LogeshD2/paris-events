FROM node:20-alpine AS builder                                                                                                             
                                                                                                                                            
WORKDIR /app                                                                                                                               
                                                                                                                                            
COPY package*.json ./                                                                                                                    
RUN npm install

COPY . .

RUN npx prisma generate
RUN npx tsc
                                                                                                                                            
FROM node:20-alpine AS production
                                                                                                                                            
WORKDIR /app                                                                                                                               

COPY package*.json ./                                                                                                                      
RUN npm install --production                                                                                                             

COPY --from=builder /app/dist ./dist                                                                                                       
COPY --from=builder /app/src/generated ./src/generated
COPY prisma ./prisma                                                                                                                       
                                                                                                                                        
EXPOSE 3000

CMD ["node", "dist/index.js"]  