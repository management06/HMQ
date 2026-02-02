"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { QrCode, Eye, EyeOff, Check, ArrowRight, ArrowLeft } from "lucide-react"
import { useRouter } from 'next/navigation'
import useSignup from '@/lib/hooks/useSignup'

const plans = [
	{
		id: "basic",
		name: "Basic",
		price: 500,
		description: "Perfect for small restaurants",
		features: ["1 location", "4 staff accounts", "Basic analytics"]
	},
	{
		id: "standard",
		name: "Standard",
		price: 800,
		description: "For growing restaurants",
		features: ["1 location", "8 staff accounts", "Advanced analytics", "Priority support"],
		recommended: true
	},
	{
		id: "premium",
		name: "Premium",
		price: 1800,
		description: "For restaurant chains",
		features: ["Multi-branch", "Unlimited staff", "Enterprise features", "24/7 support"]
	}
]

export default function SignupPage() {
	const router = useRouter();
	const { mutate: signup, isPending } = useSignup();

	const [step, setStep] = useState(1)
	const [showPassword, setShowPassword] = useState(false)
	const [selectedPlan, setSelectedPlan] = useState("standard")

	// form fields
	const [firstName, setFirstName] = useState("");
	const [lastName, setLastName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");

	const [restaurantName, setRestaurantName] = useState("");
	const [phone, setPhone] = useState("");
	const [address, setAddress] = useState("");
	const [tables, setTables] = useState("");
	const [cuisine, setCuisine] = useState("");

	const handleSubmit = async () => {
		const payload = {
			name: `${firstName} ${lastName}`.trim(),
			email,
			password,
			// custom fields allowed by better-auth
			restaurantName,
			phone,
			address,
			tables: tables ? Number(tables) : undefined,
			cuisine,
			plan: selectedPlan,
			callbackURL: "/admin",
		};

		signup(payload, {
			onSuccess(data) {
				// If server created a session it may return token and set cookie -> go to /admin
				if (data?.token) {
					router.push('/admin');
				} else {
					// Email verification required flow
					setStep(1);
				}
			},
		});
	}

	return (
		<div className="min-h-screen bg-background flex items-center justify-center p-4">
			<div className="w-full max-w-lg">
				<div className="flex justify-center mb-8">
					<Link href="/" className="flex items-center gap-2">
						<div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
							<QrCode className="w-6 h-6 text-primary-foreground" />
						</div>
						<span className="text-2xl font-semibold text-foreground">QRDine</span>
					</Link>
				</div>

				<div className="flex items-center justify-center gap-2 mb-8">
					<div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 1 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
						1
					</div>
					<div className={`w-16 h-0.5 ${step >= 2 ? "bg-primary" : "bg-secondary"}`} />
					<div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 2 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
						2
					</div>
					<div className={`w-16 h-0.5 ${step >= 3 ? "bg-primary" : "bg-secondary"}`} />
					<div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${step >= 3 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>
						3
					</div>
				</div>

				{step === 1 && (
					<Card>
						<CardHeader className="text-center">
							<CardTitle>Create Your Account</CardTitle>
							<CardDescription>Start your 14-day free trial</CardDescription>
						</CardHeader>
						<CardContent>
							<form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
								<div className="grid grid-cols-2 gap-4">
									<div className="space-y-2">
										<Label htmlFor="first-name">First Name</Label>
										<Input id="first-name" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="John" />
									</div>
									<div className="space-y-2">
										<Label htmlFor="last-name">Last Name</Label>
										<Input id="last-name" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Doe" />
									</div>
								</div>
								<div className="space-y-2">
									<Label htmlFor="email">Email</Label>
									<Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="john@restaurant.com" />
								</div>
								<div className="space-y-2">
									<Label htmlFor="password">Password</Label>
									<div className="relative">
										<Input
											id="password"
											value={password}
											onChange={(e) => setPassword(e.target.value)}
											type={showPassword ? "text" : "password"}
											placeholder="Create a strong password"
										/>
										<button
											type="button"
											onClick={() => setShowPassword(!showPassword)}
											className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
										>
											{showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
										</button>
									</div>
								</div>
								<Button type="submit" className="w-full">
									Continue
									<ArrowRight className="w-4 h-4 ml-2" />
								</Button>
							</form>
							<p className="text-center text-sm text-muted-foreground mt-6">
								Already have an account?{" "}
								<Link href="/login" className="text-primary hover:underline">
									Sign in
								</Link>
							</p>
						</CardContent>
					</Card>
				)}

				{step === 2 && (
					<Card>
						<CardHeader className="text-center">
							<CardTitle>Restaurant Details</CardTitle>
							<CardDescription>Tell us about your restaurant</CardDescription>
						</CardHeader>
						<CardContent>
							<form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
								<div className="space-y-2">
									<Label htmlFor="restaurant-name">Restaurant Name</Label>
									<Input id="restaurant-name" value={restaurantName} onChange={(e) => setRestaurantName(e.target.value)} placeholder="Spice Garden" />
								</div>
								<div className="space-y-2">
									<Label htmlFor="phone">Phone Number</Label>
									<Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="+91 98765 43210" />
								</div>
								<div className="space-y-2">
									<Label htmlFor="address">Address</Label>
									<Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="123 Food Street, City" />
								</div>
								<div className="grid grid-cols-2 gap-4">
									<div className="space-y-2">
										<Label htmlFor="tables">Number of Tables</Label>
										<Input id="tables" value={tables} onChange={(e) => setTables(e.target.value)} type="number" placeholder="20" />
									</div>
									<div className="space-y-2">
										<Label htmlFor="cuisine">Cuisine Type</Label>
										<Input id="cuisine" value={cuisine} onChange={(e) => setCuisine(e.target.value)} placeholder="Indian" />
									</div>
								</div>
								<div className="flex gap-3">
									<Button type="button" variant="outline" onClick={() => setStep(1)}>
										<ArrowLeft className="w-4 h-4 mr-2" />
										Back
									</Button>
									<Button type="button" className="flex-1" onClick={() => setStep(3)}>
										Continue
										<ArrowRight className="w-4 h-4 ml-2" />
									</Button>
								</div>
							</form>
						</CardContent>
					</Card>
				)}

				{step === 3 && (
					<Card>
						<CardHeader className="text-center">
							<CardTitle>Choose Your Plan</CardTitle>
							<CardDescription>Select a plan that fits your needs</CardDescription>
						</CardHeader>
						<CardContent>
							<RadioGroup value={selectedPlan} onValueChange={setSelectedPlan} className="space-y-3">
								{plans.map((plan) => (
									<div
										key={plan.id}
										className={`relative flex items-start space-x-3 p-4 rounded-xl border-2 transition-colors ${
											selectedPlan === plan.id ? "border-primary bg-primary/5" : "border-border"
										}`}
									>
										{plan.recommended && (
											<div className="absolute -top-2.5 right-4">
												<span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs font-medium">
													Recommended
												</span>
											</div>
										)}
										<RadioGroupItem value={plan.id} id={plan.id} className="mt-1" />
										<Label htmlFor={plan.id} className="flex-1 cursor-pointer">
											<div className="flex items-baseline justify-between">
												<span className="font-semibold text-foreground">{plan.name}</span>
												<div>
													<span className="text-xl font-bold text-foreground">{"₹"}{plan.price}</span>
													<span className="text-sm text-muted-foreground">/mo</span>
												</div>
											</div>
											<p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
											<div className="flex flex-wrap gap-2 mt-2">
												{plan.features.map((feature) => (
													<span key={feature} className="flex items-center gap-1 text-xs text-muted-foreground">
														<Check className="w-3 h-3 text-primary" />
														{feature}
													</span>
												))}
											</div>
										</Label>
									</div>
								))}
							</RadioGroup>

							<div className="mt-6 p-4 rounded-lg bg-secondary">
								<p className="text-sm text-muted-foreground text-center">
									Start with a <span className="font-medium text-foreground">14-day free trial</span>.
									No credit card required.
								</p>
							</div>

							<div className="flex gap-3 mt-6">
								<Button type="button" variant="outline" onClick={() => setStep(2)}>
									<ArrowLeft className="w-4 h-4 mr-2" />
									Back
								</Button>
								<Button className="flex-1" onClick={handleSubmit} disabled={isPending}>
									{isPending ? 'Creating…' : 'Start Free Trial'}
									<ArrowRight className="w-4 h-4 ml-2" />
								</Button>
							</div>
						</CardContent>
					</Card>
				)}
			</div>
		</div>
	)
}
