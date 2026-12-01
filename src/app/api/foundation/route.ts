import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';

export async function GET() {
  try {
    const foundationPosts = await prisma.product.findMany({
      where: { category: 'PHILANTHROPY' },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(foundationPosts);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch foundation posts' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();

    if (!session || (session.user as any)?.role !== 'ADMIN') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const post = await prisma.product.create({
      data: {
        ...body,
        category: 'PHILANTHROPY',
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create foundation post' }, { status: 500 });
  }
}