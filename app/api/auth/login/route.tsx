import { NextRequest, NextResponse } from "next/server";
import connectMongo from "../../../../lib/mongodb";
import UserModel from "../../../../models/User";
import prisma from "../../../../lib/postgres";
import bcrypt from "bcryptjs";

// ورود ساده با ایمیل و رمز
export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    // ----------------------------
    // MongoDB
    // ----------------------------
    await connectMongo();
    const userMongo = await UserModel.findOne({ email });

    // ----------------------------
    // PostgreSQL
    // ----------------------------
    const userPg = await prisma.user.findUnique({ where: { email } });

    // اعتبارسنجی (رمز را چک می‌کنیم اگر وجود داشته باشد)
    const valid =
      (userMongo && userMongo.password
        ? await bcrypt.compare(password, userMongo.password)
        : false) ||
      (userPg && userPg.password ? await bcrypt.compare(password, userPg.password) : false);

    if (!valid) {
      return NextResponse.json({ error: "ایمیل یا رمز اشتباه است" }, { status: 401 });
    }

    const name = userMongo?.name || userPg?.name || "کاربر";

    return NextResponse.json({ name });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "خطا در ورود" }, { status: 500 });
  }
}
