import { NextResponse } from 'next/server';
import Pusher from 'pusher';

const pusher = new Pusher({
  appId: "2145859",
  key: "91690a671c544d2d8732",
  secret: "eea9111e7d1acc5dc271",
  cluster: "us2",
  useTLS: true,
});

export async function POST(req: Request) {
  // Solo recibimos lo necesario para la conexión
  const { roomId, peerId, userName } = await req.json();

  // El evento es único para avisar presencia
  await pusher.trigger(`room-${roomId}`, 'user-joined', { 
    peerId, 
    userName 
  });

  return NextResponse.json({ status: "ok" });
}