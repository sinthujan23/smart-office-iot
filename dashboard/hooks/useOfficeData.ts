import { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "@/lib/firebase";
import { OfficeData } from "@/types/office";

export function useOfficeData(path: string = "office/status") {
  const [data, setData] = useState<OfficeData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    const officeRef = ref(db, path);

    const unsubscribe = onValue(
      officeRef,
      (snapshot) => {
        if (snapshot.exists()) {
          setData(snapshot.val() as OfficeData);
        } else {
          setData(null);
        }
        setLoading(false);
      },
      (err) => {
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [path]);

  return { data, loading, error, empty: !loading && !error && !data };
}
