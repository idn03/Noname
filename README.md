<h1 align="center">
  <img src="web-game/public/assets/splash-image.png" width="600" alt="Sói và Cừu — trò chơi thẻ bài nhiều người chơi">
</h1>

<h3 align="center">Trò chơi thẻ bài theo đội, chơi cùng nhau trên mạng nội bộ.</h3>

**Noname** là trò chơi nhiều người chơi theo lượt dành cho một nhóm đang ở
cùng địa điểm. Người chơi được chia thành hai đội Sói và Cừu, chọn bài theo
danh mục rồi lần lượt tấn công, phòng thủ và thực hiện thử thách. Một máy tính
làm Host điều khiển ván chơi; mọi người kết nối bằng trình duyệt qua cùng mạng
Wi-Fi hoặc LAN.

## Luật chơi

- Một ván cần **4–10 người chơi**; Host điều khiển ván và không tính vào số
  người chơi.
- Khi Host bắt đầu, máy chủ chia người chơi ngẫu nhiên và cân bằng vào đội Sói
  và đội Cừu.
- Hai đội chọn bài theo danh mục trước khi vào lượt chơi. Mỗi người quản lý ô
  bài của mình.
- Sói tấn công bằng một lá bài. Cừu chỉ có thể phòng thủ bằng lá bài chưa dùng
  thuộc cùng danh mục; người phòng thủ sẽ xử lý thử thách tương ứng.
- Nếu Cừu không phòng thủ được, Sói nhận **2 điểm**. Nếu Cừu phòng thủ đúng
  danh mục, Cừu nhận **1 điểm**; hoàn thành thử thách thành công được thêm
  **1 điểm**.
- Ván kết thúc sau số lượt đã định. Đội nhiều điểm hơn thắng; bằng điểm thì
  hòa.

## Cài đặt và chơi

### Chạy bằng Docker

1. **Tải và cài Docker Desktop.** Tải đúng phiên bản cho hệ điều hành và bộ
   xử lý của máy từ [trang Docker Desktop](https://www.docker.com/products/docker-desktop/),
   cài đặt rồi mở Docker Desktop. Chờ đến khi Docker báo đã chạy.
   Trên Windows, bật WSL 2 và tích hợp Docker Desktop với bản phân phối Linux
   bạn dùng trong WSL; xem [hướng dẫn WSL 2 của Docker](https://docs.docker.com/desktop/features/wsl/).
2. **Tải mã nguồn trò chơi.** Chọn một trong hai cách:

   - Nếu đã cài Git, mở Terminal (hoặc Terminal của WSL trên Windows) và chạy:

     ```sh
     git clone https://github.com/idn03/Noname.git
     cd Noname
     ```

   - Nếu chưa cài Git, [tải trực tiếp file ZIP của dự án](https://github.com/idn03/Noname/archive/refs/heads/main.zip),
     rồi giải nén. Không cần cài Git khi dùng cách này.

3. **Khởi động trò chơi.** Đảm bảo Docker Desktop vẫn đang chạy, sau đó chạy
   Terminal trong thư mục dự án đã tải về (thư mục chứa file `game-start`):

   ```sh
   ./game-start
   ```

   Script kiểm tra Docker, dò địa chỉ LAN, build image và chạy máy chủ. Lần đầu
   Docker tải image Node.js và cài dependency nên có thể mất vài phút. Giữ
   Terminal mở trong khi chơi.
4. **Mở phòng và mời người chơi.** Trên máy Host, mở
   `http://127.0.0.1:3000`. Người chơi khác kết nối cùng Wi-Fi/LAN bằng cách
   quét mã QR hoặc mở địa chỉ LAN được in trong Terminal. Nếu máy có nhiều
   mạng và tự dò sai địa chỉ, dừng script rồi chạy lại với địa chỉ LAN của
   Host, ví dụ `PLAYER_JOIN_HOST=192.168.1.20 ./game-start`. Nếu chạy trong WSL
   trên Windows, lấy IPv4 của adapter Wi-Fi trên Windows bằng lệnh `ipconfig`
   trong PowerShell rồi dùng địa chỉ đó cho `PLAYER_JOIN_HOST`.
5. **Dừng máy chủ.** Nhấn `Ctrl+C` trong Terminal. Dữ liệu trò chơi vẫn được
   lưu trong thư mục `.data/` trên máy Host.

### Yêu cầu

- Chọn Docker: Docker Desktop đã cài và đang chạy; trên Windows cần WSL 2 khi
  chạy script từ WSL.
- Chạy trực tiếp không dùng Docker: Node.js 22 trở lên và pnpm 10.32.0.
- 4–10 người chơi (không tính Host) trong cùng mạng Wi-Fi hoặc LAN; mỗi người
  chơi dùng một trình duyệt

### Chạy trực tiếp không dùng Docker

```sh
git clone https://github.com/idn03/Noname.git
cd Noname
pnpm install
pnpm dev
```

Mở `http://127.0.0.1:3000` trên máy Host để tạo phòng. Người chơi trên cùng mạng Wi-Fi có thể quét mã QR trong terminal của Host
hoặc mở địa chỉ LAN hiển thị ở đó bằng trình duyệt. Nếu không kết nối được, hãy cho phép Node.js nhận kết nối qua
tường lửa của mạng nội bộ.

## Phát triển

```sh
pnpm test             # Unit và integration tests
pnpm run typecheck    # Kiểm tra TypeScript
pnpm run build        # Build ứng dụng
pnpm run test:e2e     # Kiểm tra luồng trên trình duyệt
```

GitHub Actions tự chạy các bước kiểm tra trên với pull request vào `main` và
mỗi lần push lên `main`. Workflow phát triển chi tiết nằm trong
[`specs/workflow.md`](specs/workflow.md); luật sản phẩm và luật chơi đầy đủ nằm
trong [`specs/`](specs/).
