"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"

interface OrderFormProps {
  totalPrice: number
  items: Array<{ id: string; name: string; quantity: number; price: number }>
  onSubmit: (formData: FormData) => Promise<void>
}

interface FormData {
  name: string
  phone: string
  address: string
  paymentType: "cash" | "upi"
}

export function OrderForm({ totalPrice, items, onSubmit }: OrderFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    address: "",
    paymentType: "cash",
  })
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setShowConfirmation(true)
  }

  const confirmSubmit = async () => {
    setLoading(true)
    setShowConfirmation(false)
    try {
      await onSubmit(formData)
      setSubmitted(true)
      setFormData({ name: "", phone: "", address: "", paymentType: "cash" })
      setTimeout(() => setSubmitted(false), 5000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Card className="p-6 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-primary">Order Details</h2>

        {submitted && (
          <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            <p className="font-semibold">Thanks! Your order has been placed successfully.</p>
            <p className="text-sm mt-1">We will contact you soon to confirm pickup.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <Input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Phone Number</label>
            <Input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 XXXXX XXXXX"
              required
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Address</label>
            <Input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Your delivery address"
              required
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Payment Type</label>
            <select
              name="paymentType"
              value={formData.paymentType}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-border rounded-md bg-background"
            >
              <option value="cash">Cash</option>
              <option value="upi">UPI</option>
            </select>
          </div>

          <div className="bg-secondary/10 p-4 rounded-lg my-6">
            <div className="flex justify-between items-center mb-3">
              <span className="font-semibold">Total Price:</span>
              <span className="text-2xl font-bold text-primary">₹{totalPrice}</span>
            </div>
            <div className="text-sm text-muted-foreground space-y-1">
              {items
                .filter((item) => item.quantity > 0)
                .map((item) => (
                  <div key={item.id} className="flex justify-between">
                    <span>
                      {item.name} x {item.quantity}
                    </span>
                    <span>₹{item.price * item.quantity}</span>
                  </div>
                ))}
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading || totalPrice === 0}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-lg"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Placing Order...
              </>
            ) : (
              "Place Order"
            )}
          </Button>
        </form>
      </Card>

      {showConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6">
            <h3 className="text-xl font-bold mb-4 text-primary">Confirm Your Order</h3>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name:</span>
                <span className="font-semibold">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phone:</span>
                <span className="font-semibold">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Address:</span>
                <span className="font-semibold">{formData.address}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment:</span>
                <span className="font-semibold capitalize">{formData.paymentType}</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="font-semibold">Total:</span>
                <span className="text-lg font-bold text-primary">₹{totalPrice}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => setShowConfirmation(false)} variant="outline" className="flex-1">
                Cancel
              </Button>
              <Button onClick={confirmSubmit} className="flex-1 bg-primary hover:bg-primary/90">
                Confirm Order
              </Button>
            </div>
          </Card>
        </div>
      )}
    </>
  )
}
