// app/sites/[tenant]/page.tsx
interface TenantPageProps {
    params: Promise<{
        tenant: string;
    }>;
}

export default async function TenantPage({ params }: TenantPageProps) {
    const { tenant } = await params;

    console.log("🏪 Tenant Page Rendered:", tenant);

    return (
        <div className="min-h-screen p-8 bg-blue-50">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white rounded-lg shadow-lg p-8">
                    <h1 className="text-4xl font-bold mb-4 text-blue-600">
                        ✅ Success! Welcome to {tenant}
                    </h1>
                    <p className="text-gray-600 text-lg mb-6">
                        This is the website for <span className="font-semibold">{tenant}</span> UMKM
                    </p>
                    
                    <div className="mt-8 p-6 bg-green-50 border-2 border-green-200 rounded-lg">
                        <h2 className="text-xl font-semibold mb-2 text-green-800">
                            🎉 Tenant Routing is Working!
                        </h2>
                        <p className="text-green-700">
                            You are viewing the tenant-specific page for: <strong>{tenant}</strong>
                        </p>
                    </div>

                    <div className="mt-8 p-6 bg-gray-100 text-black rounded-lg">
                        <h2 className="text-xl font-semibold mb-2">Next Steps:</h2>
                        <ul className="list-disc list-inside space-y-2">
                            <li>Connect to Strapi API</li>
                            <li>Fetch tenant-specific content</li>
                            <li>Display products/services</li>
                            <li>Add contact information</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}