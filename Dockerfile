FROM node #indicate the base image

WORKDIR /app #set the working directory in the container

COPY . /app #indicate where the code is located (in the physical machine) for can be copied to the container directory

EXPOSE 5173 #indicate the port that the container (only container) will listen to

CMD ["npm", "run", "dev"] #indicate the command to run when the container starts