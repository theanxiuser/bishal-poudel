import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Home, Search } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">

      <main className="flex-1 flex items-center justify-center py-20">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <div className="text-8xl md:text-9xl font-bold text-primary/20">404</div>
              <h1 className="text-3xl md:text-4xl font-bold">Page Not Found</h1>
              <p className="text-lg text-muted-foreground text-pretty">
                Sorry, the page you're looking for doesn't exist or has been moved. Let's get you back on track.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/">
                  <Home className="h-4 w-4 mr-2" />
                  Go Home
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/portfolio">
                  <Search className="h-4 w-4 mr-2" />
                  Browse Portfolio
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
