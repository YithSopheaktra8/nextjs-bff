"use client";

import { useEffect, useState } from "react";

interface Customer {
  customerNumber: string;
  firstName: string;
  lastName: string;
  profile_id: string;
}

export default function Home() {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCustomer = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/gateway", {
          credentials: "include",
        });

        if (!res.ok) {
          setError("Error fetching customer data");
          return;
        }

        const json = await res.json();

        console.log(json);

        setCustomer({
          customerNumber: json.userId,
          firstName: json.allClaims?.given_name,
          lastName: json.allClaims?.family_name,
          profile_id: json.profile_id,
        });
      } catch (err) {
        setError("Failed to fetch customer data");
      }
    };

    fetchCustomer();
  }, []);

  if (error) return <p>{error}</p>;
  if (!customer) return <p>Loading...</p>;
  return (
    <div>
      <p className="text-3xl text-red-500">
        Customer number: {customer.customerNumber}
      </p>
      <p className="text-3xl text-red-500">
        Customer firstName: {customer.firstName}
      </p>
      <p className="text-3xl text-red-500">
        Customer lastName: {customer.lastName}
      </p>
      <p className="text-3xl text-red-500">
        Customer profile_id: {customer.profile_id}
      </p>
    </div>
  );
}
