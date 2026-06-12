'use client' // Add this since you are using hooks
import useCartStore from '@/hooks/use-cart-store'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import React from 'react'
import { Button, buttonVariants } from '../ui/button'
import { Separator } from '../ui/separator'
import { ScrollArea } from '../ui/scroll-area'
import Image from 'next/image'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { TrashIcon } from 'lucide-react'
import useSettingStore from '@/hooks/use-setting-store'
import ProductPrice from './product/product-price'
import { useLocale, useTranslations } from 'next-intl'
import { getDirection, type Locale } from '@/i18n-config'

export default function CartSidebar() {
  const { cart: { items, itemsPrice }, updateItem, removeItem } = useCartStore()
  const { setting: { common: { freeShippingMinPrice } } } = useSettingStore()

  const t = useTranslations()
  const locale = useLocale()
  const dir = getDirection(locale as Locale)

  return (
    // Increased width to w-64 (256px) for better usability
    <div className='w-64'>
      <div className={cn(
        'fixed inset-y-0 h-full w-64 border-bg bg-background z-50',
        dir === 'rtl' ? 'border-l' : 'border-r'
      )}>
        <div className='p-4 h-full flex flex-col gap-4'>
          <div className='text-center space-y-2'>
            <div className='font-medium'>{t('Cart.Subtotal')}</div>
            <div className='text-xl font-bold'>
              <ProductPrice price={itemsPrice} plain />
            </div>
            {itemsPrice > freeShippingMinPrice && (
              <div className='text-center text-xs text-muted-foreground'>
                {t('Cart.Your order qualifies for FREE Shipping')}
              </div>
            )}

            <Link
              className={cn(buttonVariants({ variant: 'outline' }), 'rounded-full w-full')}
              href='/cart'
            >
              {t('Cart.Go to Cart')}
            </Link>
            <Separator />
          </div>

          <ScrollArea className='flex-1 w-full'>
            {items.map((item) => (
              <div key={item.clientId} className='my-4'>
                <div className='flex flex-col items-center gap-2'>
                  <Link href={`/product/${item.slug}`}>
                    <div className='relative h-32 w-32'>
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes='(max-width: 768px) 100vw, 128px'
                        className='object-contain'
                      />
                    </div>
                  </Link>
                  <div className='text-sm font-semibold truncate w-full text-center'>
                    {item.name}
                  </div>
                  <ProductPrice price={item.price} plain />
                  
                  <div className='flex gap-2 items-center'>
                    <Select
                      value={item.quantity.toString()}
                      onValueChange={(value) => updateItem(item, Number(value))}
                    >
                      <SelectTrigger className='w-16'>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: item.countInStock }).map((_, i) => (
                          <SelectItem value={(i + 1).toString()} key={i + 1}>
                            {i + 1}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Button variant='ghost' size='icon' onClick={() => removeItem(item)}>
                      <TrashIcon className='w-4 h-4 text-destructive' />
                    </Button>
                  </div>
                </div>
                <Separator className='mt-4' />
              </div>
            ))}
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}