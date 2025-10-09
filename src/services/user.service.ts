import { Role } from "@prisma/client";
import { prisma } from "../lib/prisma";

export const userService = {
  getById: async (uuid: string) => {
    return prisma.user.findUnique({ where: { uuid } });
  },

  getAll: async () => {
    return prisma.user.findMany();
  },

  create: async (data: { email: string; name: string; role?: Role; uuid?: string }) => {
    return prisma.user.create({ data });
  },

  updateRole: async (uuid: string, role: Role) => {
    return prisma.user.update({
      where: { uuid },
      data: { role },
    });
  },

  delete: async (uuid: string) => {
    return prisma.user.delete({ where: { uuid } });
  },
};
