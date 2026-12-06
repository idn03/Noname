import { MIN_JOINING_PLAYERS } from '../../../../shared/game-limits';
import type { Socket } from 'socket.io-client';
import type { LOBBY_EVENTS, LobbyCommandReply, LobbyErrorCode } from '../../../../shared/lobby-contract';

export type LobbyCommand = typeof LOBBY_EVENTS.hostCreate
  | typeof LOBBY_EVENTS.hostStart
  | typeof LOBBY_EVENTS.hostCancel
  | typeof LOBBY_EVENTS.hostDeleteRoom
  | typeof LOBBY_EVENTS.hostReplay
  | typeof LOBBY_EVENTS.join
  | typeof LOBBY_EVENTS.selectCard
  | typeof LOBBY_EVENTS.removeCard
  | typeof LOBBY_EVENTS.attack
  | typeof LOBBY_EVENTS.defend
  | typeof LOBBY_EVENTS.recordChallengeOutcome;

export function emitLobbyCommand(
  socket: Socket | null,
  event: LobbyCommand,
  payload: unknown,
  onReply: (reply: LobbyCommandReply | undefined, timedOut: boolean) => void,
  timeoutMs = 8000,
): void {
  if (!socket) {
    onReply(undefined, true);
    return;
  }
  socket.timeout(timeoutMs).emit(event, payload, (error: Error | null, reply: LobbyCommandReply) => {
    onReply(error ? undefined : reply, Boolean(error));
  });
}

export function errorText(code: LobbyErrorCode): string {
  const messages: Record<LobbyErrorCode, string> = {
    INVALID_NAME: 'Tên cần từ 1 đến 24 ký tự và không chứa ký tự điều khiển.',
    NO_ACTIVE_SESSION: 'Chưa có phòng đang hoạt động. Hãy thử lại sau.',
    LOBBY_CLOSED: 'Trận đã bắt đầu, phòng không nhận thêm người chơi.',
    LOBBY_FULL: 'Phòng đã đủ 10 người chơi.',
    INVALID_CREDENTIAL: 'Phiên chơi đã hết hạn. Hãy nhập tên để tham gia lại.',
    INVALID_REQUEST: 'Yêu cầu không hợp lệ.',
    SESSION_ALREADY_ACTIVE: 'Đã có một phòng đang hoạt động.',
    HOST_CREATION_LOCAL_ONLY: 'Chỉ có thể tạo phòng từ máy chủ trò chơi.',
    NOT_AUTHORIZED: 'Chỉ Chủ phòng được thực hiện thao tác này.',
    NOT_ENOUGH_PLAYERS: `Cần ít nhất ${MIN_JOINING_PLAYERS} người chơi đang kết nối để bắt đầu.`,
    START_REQUIRES_CONFIRMATION: 'Hãy xác nhận bắt đầu với ít hơn 10 người chơi.',
    SANDBOX_ROOM: 'Phòng Sandbox chỉ nhận người chơi giả lập, không nhận người chơi qua liên kết.',
    SESSION_NOT_ACTIVE: 'Phòng không còn hoạt động.',
    SELECTION_CLOSED: 'Vòng chọn thẻ đã kết thúc.',
    INVALID_SELECTION: 'Lựa chọn thẻ hoặc thử thách không hợp lệ.',
    CARD_NOT_FOUND: 'Bạn chưa gửi thẻ nào để gỡ bỏ.',
  INVALID_TURN: 'Thao tác không hợp lệ ở lượt chơi hiện tại.',
  };
  return messages[code];
}
