import { prisma } from '../client';
import { PropertyRepository } from '../repositories/property.repository';

const initialProperties = [
  {
    sanityId: 'property-bestone-flagship',
    slug: 'bestone-flagship',
    displayName: 'Bestone Flagship',
    status: 'active',
    timezone: 'Africa/Nairobi',
    currency: 'USD',
  },
] as const;

export async function seedPhase1OperationalData() {
  const propertyRepository = new PropertyRepository(prisma);

  for (const property of initialProperties) {
    await propertyRepository.upsertOperationalProperty(property);
  }
}

if (process.env.BESTONE_RUN_SEED === 'true') {
  await seedPhase1OperationalData();
  await prisma.$disconnect();
}
