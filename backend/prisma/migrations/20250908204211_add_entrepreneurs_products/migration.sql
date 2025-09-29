/*
  Warnings:

  - You are about to drop the column `category` on the `entrepreneur` table. All the data in the column will be lost.
  - You are about to drop the column `followers` on the `entrepreneur` table. All the data in the column will be lost.
  - You are about to drop the column `instagramLink` on the `entrepreneur` table. All the data in the column will be lost.
  - You are about to drop the column `whatsappLink` on the `entrepreneur` table. All the data in the column will be lost.
  - You are about to drop the column `image` on the `product` table. All the data in the column will be lost.
  - You are about to alter the column `price` on the `product` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Double`.
  - Added the required column `updatedAt` to the `Entrepreneur` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `entrepreneur` DROP COLUMN `category`,
    DROP COLUMN `followers`,
    DROP COLUMN `instagramLink`,
    DROP COLUMN `whatsappLink`,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    MODIFY `description` VARCHAR(191) NULL,
    MODIFY `profileImage` VARCHAR(191) NULL,
    MODIFY `tiktokLink` VARCHAR(191) NULL;

-- AlterTable
ALTER TABLE `product` DROP COLUMN `image`,
    ADD COLUMN `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `imageUrl` VARCHAR(191) NULL,
    ADD COLUMN `updatedAt` DATETIME(3) NOT NULL,
    MODIFY `price` DOUBLE NOT NULL;
