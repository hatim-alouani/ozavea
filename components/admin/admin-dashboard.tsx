                  {uploadingImage && (
                    <p className="oz-admin-loading">جارٍ الرفع إلى تخزين Supabase…</p>
                  )}

                  {form.image_url && (
                    <div className="oz-admin-image-preview">
                      <img
                        src={form.image_url}
                        alt="معاينة المنتج"
                        style={{
                          display: "block",
                          width: "100%",
                          maxWidth: "220px",
                          height: "220px",
                          objectFit: "cover",
                          borderRadius: "12px",
                        }}
                      />
                      <button
                        type="button"
                        className="oz-admin-cancel"
                        disabled={uploadingImage}
                        onClick={() => updateField("image_url", "")}
                      >
                        Remove image
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* VISIBILITY */}
              <div className="oz-admin-form-section">
                <h3>ظهور المنتج في المتجر</h3>
                <label className="oz-admin-toggle-row">
                  <div>
                    <strong>نشر المنتج</strong>
                    <small>مرئي للعملاء في واجهة المتجر</small>
                  </div>
                  <input
                    type="checkbox"
                    checked={form.active}
                    onChange={(e) => updateField("active", e.target.checked)}
                  />
                </label>
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="oz-admin-modal-footer">
              <button
                className="oz-admin-cancel"
                onClick={() => !saving && !uploadingImage && setModalOpen(false)}
                disabled={saving || uploadingImage}
              >
                Cancel
              </button>
              <button
                className="oz-admin-primary"
                onClick={saveProduct}
                disabled={saving || uploadingImage}
              >
                {uploadingImage
                  ? "جارٍ رفع الصورة…"
                  : saving
                    ? "جارٍ الحفظ…"
                    : editingId
                      ? "حفظ التغييرات"
                      : "إنشاء المنتج"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  label,
  value,
  icon,
  detail,
  warning = false,
}: {
  label: string;
  value: number;
  icon: string;
  detail: string;
  warning?: boolean;
}) {
  return (
    <div className="oz-admin-stat-card">
      <div className={`oz-admin-stat-icon ${warning ? "warning" : ""}`}>
        {icon}
      </div>
      <p>{label}</p>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

function Field({
  label,
  children,
  rtl = false,
}: {
  label: string;
  children: ReactNode;
  rtl?: boolean;
}) {
  return (
    <label className={`oz-admin-field ${rtl ? "rtl" : ""}`}>
      <span>{label}</span>
      {children}
    </label>
  );
}
