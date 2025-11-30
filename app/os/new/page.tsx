
import AuthGuard from "@/components/AuthGuard";

export default function NewOS(){
  const submit = (e)=>{ e.preventDefault(); };
  return (
    <AuthGuard>
      <section>
        <h1>Nova Ordem de Serviço</h1>
        <form onSubmit={submit}>
          <button type="submit">Salvar</button>
        </form>
      </section>
    </AuthGuard>
  );
}
