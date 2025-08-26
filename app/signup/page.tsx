
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { SignUpForm } from '@/components/signup-form';

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <div className="w-full max-w-lg">
        <Card className="shadow-2xl">
            <CardHeader className="text-center space-y-2">
              <CardTitle className="font-headline text-3xl">Create an Account</CardTitle>
              <CardDescription>Join Project Central and streamline your workflow.</CardDescription>
            </CardHeader>
            <CardContent>
              <SignUpForm />
              <div className="mt-6 text-center text-sm">
                Already have an account?{' '}
                <Link href="/" className="underline font-semibold text-primary hover:text-primary/80">
                  Login
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
    </main>
  );
}
