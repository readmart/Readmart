'use client'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/use-toast'

export function TestToastButton() {
  return (
    <Button
      onClick={() =>
        toast({
          title: 'Welcome to Readmart',
          description: 'UI system integrated. Explore components.',
        })
      }
    >
      Test Toast
    </Button>
  )
}
