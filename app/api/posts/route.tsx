import { NextRequest, NextResponse } from "next/server";
import connectMongo from "../../../lib/mongodb";
import PostModel from "../../../models/Post";
import prisma from "../../../lib/postgres";
import pool from "../../../lib/mysql"; // ✅ اتصال MySQL

// 📌 گرفتن پست‌ها از Mongo + PostgreSQL + MySQL
export async function GET() {
  try {
    // MongoDB
    await connectMongo();
    const mongoPosts = await PostModel.find().lean();

    // PostgreSQL
    const pgPosts = await prisma.post.findMany();

    // MySQL
    const [mysqlPosts]: any = await pool.query("SELECT title, content FROM posts");

    const allPosts = [
      ...mongoPosts.map((p: any) => ({
        source: "MongoDB",
        title: p.title,
        content: p.content,
      })),
      ...pgPosts.map((p: any) => ({
        source: "Postgres",
        title: p.title,
        content: p.content,
      })),
      ...mysqlPosts.map((p: any) => ({
        source: "MySQL",
        title: p.title,
        content: p.content,
      })),
    ];

    return NextResponse.json(allPosts);
  } catch (error) {
    console.error("GET Error:", error);
    return NextResponse.json([], { status: 500 });
  }
}

// 📌 ذخیره پست جدید در Mongo + PostgreSQL + MySQL
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, content } = body;

    // ذخیره در MongoDB
    await connectMongo();
    const newPost = new PostModel({ title, content });
    await newPost.save();

    // ذخیره در PostgreSQL
    await prisma.post.create({
      data: { title, content },
    });

    // ذخیره در MySQL
    await pool.query(
      "INSERT INTO posts (title, content) VALUES (?, ?)",
      [title, content]
    );

    return NextResponse.json({ message: "پست در همه دیتابیس‌ها ذخیره شد ✅" });
  } catch (error) {
    console.error("POST Error:", error);
    return NextResponse.json(
      { error: "خطا در ذخیره پست" },
      { status: 500 }
    );
  }
}
