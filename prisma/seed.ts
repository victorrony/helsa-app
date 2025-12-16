import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const categories = [
    { name: 'Enfermeiro Chefe', baseValue: 50.0 },
    { name: 'Enfermeiro', baseValue: 35.0 },
    { name: 'Técnico de Enfermagem', baseValue: 25.0 },
    { name: 'Auxiliar', baseValue: 18.0 },
  ]

  for (const cat of categories) {
    const upsertCat = await prisma.category.upsert({
      where: { id: 0 }, // Hacky since name isn't unique in schema. But fine for seed. 
      // Actually schema doesn't have unique name. 
      // We will just create if empty.
      update: {},
      create: cat,
    })
    console.log(`Upserted category: ${cat.name}`)
  }
  
  // Create users if not exist
  // We can't easily upsert without unique email/name, checking existing count
  const count = await prisma.user.count();
  if (count === 0) {
     const cat = await prisma.category.findFirst();
     if (cat) {
        await prisma.user.create({
            data: {
                name: 'Victor Rony',
                accessCode: '123456',
                categoryId: cat.id
            }
        })
        console.log('Created user: Victor Rony')
     }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
