Để xây dựng một website đơn giản và chạy trên Docker, sau đó deploy lên GitHub Pages (nếu là website tĩnh) hoặc deploy lên một server khác (nếu là website động), tôi sẽ hướng dẫn bạn từ đầu đến cuối về việc tạo ra một website và chạy nó trong Docker, cùng với cách deploy lên GitHub. Chúng ta sẽ chia thành các bước cụ thể như sau:

### 1. **Tạo Website**

Trước tiên, bạn cần có một website đơn giản. Chúng ta sẽ tạo một website tĩnh sử dụng HTML, CSS và JavaScript.

#### 1.1. Tạo thư mục dự án

Tạo một thư mục mới trên máy tính của bạn, ví dụ như `docker-website`, và vào thư mục đó:

```bash
mkdir docker-website
cd docker-website
```

#### 1.2. Tạo file HTML

Tạo một file `index.html` trong thư mục `docker-website`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Docker Website</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            text-align: center;
            padding: 50px;
            background-color: #f0f0f0;
        }
        h1 {
            color: #333;
        }
        p {
            font-size: 18px;
        }
    </style>
</head>
<body>
    <h1>Welcome to My Docker Website!</h1>
    <p>This is a simple website running in a Docker container.</p>
</body>
</html>
```

#### 1.3. Tạo file CSS (tuỳ chọn)

Bạn có thể tạo một file `style.css` để định dạng cho website của mình (tuy nhiên ở ví dụ trên tôi đã nhúng CSS trực tiếp trong `index.html`).

### 2. **Cài đặt Docker**

Nếu bạn chưa có Docker, bạn cần cài đặt Docker trên máy tính của mình.

#### 2.1. Cài đặt Docker trên Windows/Mac/Linux

* **Windows và Mac**: Tải Docker Desktop tại [Docker's official page](https://www.docker.com/products/docker-desktop).
* **Linux**: Làm theo hướng dẫn tại [Docker installation guide](https://docs.docker.com/engine/install/).

Sau khi cài đặt, bạn có thể kiểm tra Docker có hoạt động không bằng cách mở terminal và gõ:

```bash
docker --version
```

Nếu Docker đã được cài đặt thành công, bạn sẽ thấy thông tin phiên bản của Docker.

### 3. **Tạo Dockerfile**

Dockerfile là nơi bạn sẽ cấu hình các container Docker của mình. Tạo một file có tên `Dockerfile` trong thư mục dự án.

#### 3.1. Cấu hình Dockerfile

```Dockerfile
# Sử dụng một image nginx chính thức làm base image
FROM nginx:alpine

# Copy file index.html vào trong container
COPY index.html /usr/share/nginx/html/

# Expose port 80 để truy cập vào website
EXPOSE 80

# Mặc định chạy nginx
CMD ["nginx", "-g", "daemon off;"]
```

Giải thích:

* **FROM nginx:alpine**: Dùng image `nginx` từ Docker Hub. `alpine` là phiên bản nhẹ của Nginx.
* **COPY index.html /usr/share/nginx/html/**: Sao chép file `index.html` từ thư mục hiện tại vào thư mục mặc định của Nginx trong container.
* **EXPOSE 80**: Mở cổng 80 cho phép truy cập website qua HTTP.
* **CMD ["nginx", "-g", "daemon off;"]**: Chạy Nginx khi container được khởi động.

### 4. **Build Docker Image**

Sau khi bạn đã tạo Dockerfile, hãy build Docker image của bạn.

```bash
docker build -t my-website .
```

Lệnh này sẽ tạo một Docker image với tên `my-website` từ Dockerfile trong thư mục hiện tại.

### 5. **Chạy Docker Container**

Chạy container từ image bạn vừa tạo:

```bash
docker run -d -p 8080:80 my-website
```

* **-d**: Chạy container ở chế độ nền.
* **-p 8080:80**: Mở cổng 8080 trên máy của bạn và ánh xạ tới cổng 80 trong container.

Bây giờ bạn có thể mở trình duyệt và truy cập vào `http://localhost:8080` để xem website của mình.

### 6. **Đẩy Docker Image lên Docker Hub (tuỳ chọn)**

Nếu bạn muốn chia sẻ Docker image của mình, bạn có thể đẩy nó lên Docker Hub.

#### 6.1. Đăng nhập vào Docker Hub

```bash
docker login
```

#### 6.2. Đẩy Image lên Docker Hub

```bash
docker tag my-website your-dockerhub-username/my-website
docker push your-dockerhub-username/my-website
```

Thay `your-dockerhub-username` bằng tên người dùng của bạn trên Docker Hub.

### 7. **Deploy Website lên GitHub**

Giờ bạn sẽ deploy website của mình lên GitHub để chia sẻ hoặc để website có thể truy cập công khai.

#### 7.1. Tạo một repository trên GitHub

* Truy cập vào [GitHub](https://github.com) và tạo một repository mới. Ví dụ, bạn có thể đặt tên là `docker-website`.

#### 7.2. Đẩy mã nguồn lên GitHub

* Đẩy mã nguồn của bạn lên repository GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/your-username/docker-website.git
git push -u origin master
```

Thay `your-username` bằng tên người dùng GitHub của bạn.

#### 7.3. Cấu hình GitHub Pages (nếu là website tĩnh)

Nếu website của bạn là website tĩnh (chỉ có HTML/CSS/JS), bạn có thể sử dụng GitHub Pages để deploy:

* Truy cập vào repository của bạn trên GitHub.
* Vào phần **Settings** > **Pages**.
* Chọn branch `main` và folder là `/root`.
* Sau đó, bạn sẽ có một URL để truy cập website của mình.

Nếu website của bạn có backend động (như Node.js, PHP...), bạn không thể sử dụng GitHub Pages mà cần deploy lên các dịch vụ khác như Heroku, AWS, hoặc DigitalOcean.

### 8. **Deploy Website (Dynamic) lên Heroku (nếu cần backend)**

Nếu bạn muốn deploy website động (ví dụ sử dụng Node.js), Heroku là một dịch vụ miễn phí hỗ trợ deploy các ứng dụng backend dễ dàng.

#### 8.1. Cài đặt Heroku CLI

* Tải và cài đặt Heroku CLI từ [Heroku official page](https://devcenter.heroku.com/articles/heroku-cli).

#### 8.2. Deploy lên Heroku

* Đăng nhập vào Heroku:

```bash
heroku login
```

* Tạo ứng dụng mới trên Heroku:

```bash
heroku create
```

* Đẩy mã nguồn lên Heroku:

```bash
git push heroku master
```

* Mở ứng dụng của bạn:

```bash
heroku open
```