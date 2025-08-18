'use client'
// import { useState, useEffect } from "react"
// import { useRouter } from "next/router"
// import supabase from "@/supabase/supabase.setup/db"
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

interface featureProps {
    text: string
    inactive?: boolean
    light?: boolean
}


function Feature({ text, inactive, light }: featureProps) {
  return (
    <div className="flex items-center gap-2">
      <CheckCircle2 className={`w-5 h-5 ${inactive ? "text-gray-300" : light ? "text-white" : "text-blue-500"}`} />
      <span className={`${inactive ? "text-gray-400" : light ? "text-white" : "text-gray-700"}`}>
        {text}
      </span>
    </div>
  )
}

export default function Billing() {
  return(
    <div className="min-h-screen flex flex-col md:flex-row gap-6 justify-center items-center p-6">
  {/* Free Plan */}
  <Card className="w-full max-w-sm rounded-2xl shadow-lg border">
    <CardHeader className="text-center">
      <CardTitle className="text-lg font-semibold">Free</CardTitle>
      <p className="text-4xl font-bold text-blue-500 mt-2">$0</p>
    </CardHeader>
    <CardContent className="space-y-4">
      <Feature text="Basic Business Solutions" />
      <Feature text="Regular News Update" />
      <Feature text="Community Support" />
      <Feature text="Limited Social Media Marketing" inactive />
      <Button className="w-full mt-4">Select</Button>
    </CardContent>
  </Card>

  {/* Pro Plan */}
  <Card className="w-full max-w-sm rounded-2xl shadow-lg border bg-gradient-to-br from-blue-500 to-blue-700 text-white">
    <CardHeader className="text-center">
      <CardTitle className="text-lg font-semibold text-white">Pro</CardTitle>
      <p className="text-4xl font-bold mt-2">$29</p>
    </CardHeader>
    <CardContent className="space-y-4">
      <Feature text="Business Solutions" light />
      <Feature text="Regular News Update" light />
      <Feature text="Live Chat and Support" light />
      <Feature text="Social Media Marketing" light />
      <Button
        variant="secondary"
        className="w-full mt-4 bg-white text-blue-600 hover:bg-gray-200"
      >
        Select
      </Button>
    </CardContent>
  </Card>
</div>

  )
} 