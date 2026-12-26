import { Router } from "express";
import { prisma } from "../lib/prisma.ts";
import passport from "passport";
import type { UserTokenData } from "../types/user.ts";
import AppError from "../utils/appError.ts";
import { Prisma } from "../../prisma/generated/prisma/client.ts";

const friendsRoute = Router();

friendsRoute.use(passport.authenticate("jwt", { session: false }));

friendsRoute.get("/people-you-may-know", async (req, res) => {
  const loggedInUser = req.user as UserTokenData;
  if (!loggedInUser) {
    return res.json({
      message: "User not logged in",
    });
  }
  const cursor = req.query.cursor;
  const fetchFriendsLimit = 1;

  try {
    const friends = await prisma.user.findMany({
      where: {
        id: {
          not: loggedInUser.id,
        },
        ...(cursor && {
          created_at: {
            gte: new Date(String(cursor)),
          },
        }),
      },
      select: {
        id: true,
        created_at: true,
        profile: {
          select: {
            firstName: true,
            lastName: true,
            profileImgUrl: true,
          },
        },
      },
      orderBy: [
        {
          created_at: "asc",
        },
        {
          id: "asc",
        },
      ],
      take: fetchFriendsLimit + 1,
    });
    const sentReqIds = await prisma.friendship.findMany({
      where: {
        requesterId: loggedInUser.id,
      },
      select: {
        addresseeId: true,
      },
    });
    const receiveReqIds = await prisma.friendship.findMany({
      where: {
        addresseeId: loggedInUser.id,
      },
      select: {
        requesterId: true,
      },
    });
    const omittedIds = new Set();
    for (const element of sentReqIds) {
      omittedIds.add(element.addresseeId);
    }
    for (const element of receiveReqIds) {
      omittedIds.add(element.requesterId);
    }
    const possibleFriends = friends
      .slice(0, fetchFriendsLimit)
      .filter((friend) => !omittedIds.has(friend.id));

    console.log("Sent req", sentReqIds);
    console.log("receive req", receiveReqIds);
    console.log("Friends", friends);
    console.log("omitted ids", omittedIds);
    console.log("possible friends", possibleFriends);
    console.log("New req------");

    const hasMore = friends.length > fetchFriendsLimit;

    const friendsList = hasMore
      ? possibleFriends.slice(0, fetchFriendsLimit)
      : possibleFriends;

    const nextCursor = hasMore ? friends[friends.length - 1].created_at : null;

    return res.json({
      success: true,
      friends: friendsList,
      nextCursor,
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      throw new AppError("Db query known error", Number(error.code));
    }
    throw new AppError("Db error", 500);
  }
});

friendsRoute.post(
  "/people-you-may-know/:requesterId/sent",
  async (req, res) => {
    const loggedInUser = req.user as UserTokenData;
    if (!loggedInUser) {
      return res.json({
        message: "User not logged in",
      });
    }
    const requesterId = req.params.requesterId;
    try {
      await prisma.friendship.create({
        data: {
          requesterId: loggedInUser.id,
          addresseeId: requesterId,
          status: "PENDING",
        },
      });
      return res.status(201).json({
        success: true,
        message: "Friend request sent",
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        throw new AppError("Db query known error", Number(error.code));
      }
      throw new AppError("Db error", 500);
    }
  },
);

export default friendsRoute;
