import ContactDetail from "@/components/admin/ContactDetail";

export default async function ContactDetailPage({ params }) {
  const { id } = await params;
  return <ContactDetail contactId={id} />;
}
