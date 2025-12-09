import { currentUser } from "@clerk/nextjs/server";
import {db} from "@/lib/db";

export async function checkUser() {
    const user = await currentUser();
    if (!user) {
        return null;
    }
    const loggedInUser = await db.user.findUnique({
        where: {
            clerkId: user.id,
        },
    });
    if (!loggedInUser) {
        const newUser = await db.user.create({
            data: {
                clerkUserId: user.id,
                clerkId: user.id,
                name: `${user.firstName} ${user.lastName}`,
                imageUrl: user.imageUrl,
                email: user.emailAddresses[0]?.emailAddress || "",
            },
        });
        return newUser;
    }
    return loggedInUser;

};
