import { NextRequest, NextResponse } from "next/server";
import connectMongo from "@/lib/mongodb";
import UserModel from "@/models/User";
import prisma from "@/lib/postgres";
import pool from "@/lib/mysql";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { name, email, password } = await req.json();
    if (!email || !password || !name) return NextResponse.json({ error: "فیلدها کامل نیست" }, { status: 400 });

    const hashedPassword = await bcrypt.hash(password, 10);

    await connectMongo();
    await new UserModel({ name, email, password: hashedPassword }).save();
    await prisma.user.create({ data: { name, email, password: hashedPassword } });
    await pool.query("INSERT INTO users (name,email,password) VALUES (?,?,?)", [name, email, hashedPassword]);

    return NextResponse.json({ message: "ثبت‌نام موفق ✅" });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "خطا در ثبت‌نام" }, { status: 500 });
  }
}
