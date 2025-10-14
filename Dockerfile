# Sử dụng một image nginx chính thức làm base image
FROM nginx:alpine

# Copy file index.html vào trong container
COPY index.html /usr/share/nginx/html/

# Expose port 80 để truy cập vào website
EXPOSE 80

# Mặc định chạy nginx
CMD ["nginx", "-g", "daemon off;"]
