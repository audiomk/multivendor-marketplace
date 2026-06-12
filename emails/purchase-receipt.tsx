import {
  Body, Column, Container, Head, Heading, Html, Img, Link,
  Preview, Row, Section, Tailwind, Text,
} from '@react-email/components'
import { formatCurrency } from '@/lib/utils'
import { IOrder } from '@/lib/db/models/order.model'

type PurchaseReceiptEmailProps = {
  order: IOrder
  site: { url: string; name: string }
}

const dateFormatter = new Intl.DateTimeFormat('en', { dateStyle: 'medium' })

export default function PurchaseReceiptEmail({
  order,
  site,
}: PurchaseReceiptEmailProps) {
  return (
    <Html>
      <Preview>View order receipt</Preview>
      <Tailwind>
        <Head />
        <Body className='font-sans bg-white'>
          <Container className='max-w-xl'>
            <Heading>Purchase Receipt</Heading>
            <Section>
              <Row>
                <Column>
                  <Text className='mb-0 text-gray-500 whitespace-nowrap text-nowrap mr-4'>
                    Order ID
                  </Text>
                  {/* Safely convert _id to string */}
                  <Text className='mt-0 mr-4'>{order._id?.toString()}</Text>
                </Column>
                <Column>
                  <Text className='mb-0 text-gray-500 whitespace-nowrap text-nowrap mr-4'>
                    Purchased On
                  </Text>
                  <Text className='mt-0 mr-4'>
                    {order.createdAt ? dateFormatter.format(new Date(order.createdAt)) : 'N/A'}
                  </Text>
                </Column>
                <Column>
                  <Text className='mb-0 text-gray-500 whitespace-nowrap text-nowrap mr-4'>
                    Price Paid
                  </Text>
                  <Text className='mt-0 mr-4'>
                    {formatCurrency(order.totalPrice)}
                  </Text>
                </Column>
              </Row>
            </Section>
            
            <Section className='border border-solid border-gray-500 rounded-lg p-4 my-4'>
              {order.items.map((item) => (
                <Row key={item.product as string} className='mt-8'>
                  <Column className='w-20'>
                    <Link href={`${site.url}/product/${item.slug}`}>
                      <Img
                        width='80'
                        alt={item.name}
                        className='rounded'
                        src={item.image.startsWith('/') ? `${site.url}${item.image}` : item.image}
                      />
                    </Link>
                  </Column>
                  <Column className='align-top'>
                    <Link href={`${site.url}/product/${item.slug}`}>
                      <Text className='mx-2 my-0'>{item.name} x {item.quantity}</Text>
                    </Link>
                  </Column>
                  <Column align='right' className='align-top'>
                    <Text className='m-0'>{formatCurrency(item.price)}</Text>
                  </Column>
                </Row>
              ))}
              
              {[
                { name: 'Items', price: order.itemsPrice },
                { name: 'Tax', price: order.taxPrice },
                { name: 'Shipping', price: order.shippingPrice },
                { name: 'Total', price: order.totalPrice },
              ].map(({ name, price }) => (
                <Row key={name} className='py-1'>
                  <Column align='right' className='pr-2'>{name}:</Column>
                  <Column align='right' width={70}>
                    <Text className='m-0 font-bold'>{formatCurrency(price)}</Text>
                  </Column>
                </Row>
              ))}
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}