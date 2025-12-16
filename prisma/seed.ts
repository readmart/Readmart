import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const books = [
    {
      title: 'Clean Code',
      author: 'Robert C. Martin',
      description: 'A Handbook of Agile Software Craftsmanship',
      priceCents: 2999
    },
    {
      title: 'The Pragmatic Programmer',
      author: 'Andrew Hunt, David Thomas',
      description: 'Journey to Mastery',
      priceCents: 2599
    }
  ]

  for (const b of books) {
    await prisma.book.upsert({
      where: { title: b.title },
      update: {},
      create: b
    })
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    await prisma.$disconnect()
    process.exit(1)
  })
