import { useEffect, useState } from "react";
import { ClipboardList, CheckCircle, XCircle, Building2 } from "lucide-react";

import { supabase } from "../services/supabase/SupabaseClient";
import styles from "./AdminApplications.module.scss";

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(null);
  const [error, setError] = useState("");

  const loadApplications = async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("organizer_applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
    } else {
      setApplications(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleReview = async (id, status) => {
    if (processing) return;

    const confirmed = window.confirm(
      status === "approved" ? "Одобрить заявку?" : "Отклонить заявку?",
    );

    if (!confirmed) return;

    setProcessing(id);
    setError("");

    const { error } = await supabase.rpc("review_organizer_application", {
      p_application_id: id,
      p_status: status,
    });

    if (error) {
      setError(error.message);
    } else {
      await loadApplications();
    }

    setProcessing(null);
  };

  if (loading) {
    return <p>Loading applications...</p>;
  }

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <ClipboardList size={28} />

        <div>
          <h1>Organizer Applications</h1>
          <p>Review and manage organizer requests.</p>
        </div>
      </div>

      {error && <div className={styles.error}>{error}</div>}

      {applications.length === 0 ? (
        <div className={styles.empty}>
          <ClipboardList size={36} />
          <h2>No applications</h2>
          <p>There are no organizer requests yet.</p>
        </div>
      ) : (
        <div className={styles.list}>
          {applications.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.organization}>
                  <Building2 size={24} />
                  <h2>{item.organization_name}</h2>
                </div>

                <span className={styles[item.status]}>{item.status}</span>
              </div>

              <p>{item.description}</p>

              <div className={styles.details}>
                <span>Phone: {item.contact_phone}</span>
                <span>Website: {item.website || "—"}</span>
                <span>
                  Date: {new Date(item.created_at).toLocaleDateString("ru-RU")}
                </span>
              </div>

              {item.status === "pending" && (
                <div className={styles.actions}>
                  <button
                    className={styles.approve}
                    disabled={processing !== null}
                    onClick={() => handleReview(item.id, "approved")}
                  >
                    <CheckCircle size={18} />
                    Approve
                  </button>

                  <button
                    className={styles.reject}
                    disabled={processing !== null}
                    onClick={() => handleReview(item.id, "rejected")}
                  >
                    <XCircle size={18} />
                    Reject
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default AdminApplications;
