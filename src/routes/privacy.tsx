import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site } from "@/data/site";

// Политика конфиденциальности для приложения Meta «AutomateMe», которое отвечает на
// комментарии и сообщения в Instagram @koishybek.o. Meta требует эту ссылку для живого режима.
// Двуязычная целиком: её читают и клиенты из Казахстана, и ревьюеры Meta.

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Olzhas Koishybek" },
      { name: "description", content: "How the AutomateMe Instagram assistant of @koishybek.o handles comments and messages." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: PrivacyPage,
});

const UPDATED = "27.10.2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-[22px] font-medium tracking-[-0.01em]">{title}</h2>
      <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-ink-2">{children}</div>
    </section>
  );
}

function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="wrap max-w-[760px] pt-[calc(var(--header-h)+8svh)] pb-24">
        <h1 className="text-[clamp(36px,4vw,60px)] leading-none tracking-[-0.035em]">Политика конфиденциальности</h1>
        <p className="mt-4 text-ink-2">Обновлено {UPDATED}</p>

        <Section title="Кто мы">
          <p>
            Приложение AutomateMe принадлежит Олжасу Койшыбеку (Казахстан) и работает только с одним аккаунтом Instagram:{" "}
            <a className="link-line" href="https://www.instagram.com/koishybek.o/">@koishybek.o</a>. Оно отвечает на комментарии
            и сообщения в директе и помогает связаться с автором в WhatsApp.
          </p>
        </Section>

        <Section title="Какие данные обрабатываются">
          <p>
            Когда вы комментируете публикацию @koishybek.o или пишете в директ, приложение получает через официальный API Instagram
            ваше имя пользователя, текст комментария или сообщения и время отправки. Пароли, контакты и другие данные вашего аккаунта
            приложение не получает.
          </p>
        </Section>

        <Section title="Зачем">
          <p>
            Только чтобы ответить вам: на комментарий с кодовым словом, на сообщение в директе, и передать автору вашу заявку. Для
            ответов в директе используется языковая модель: ей передаётся текст переписки, без вашего имени пользователя. Данные не
            продаются, не используются для рекламы и не передаются третьим лицам, кроме этих технических сервисов.
          </p>
        </Section>

        <Section title="Сколько хранится">
          <p>История переписки хранится не дольше 90 дней, затем удаляется.</p>
        </Section>

        <Section title="Как удалить свои данные">
          <p>
            Напишите в директ @koishybek.o слово «УДАЛИТЬ» или письмо на{" "}
            <a className="link-line" href={`mailto:${site.email}`}>{site.email}</a>. Все ваши сообщения и комментарии будут удалены
            из базы приложения в течение 7 дней, а мы подтвердим удаление.
          </p>
        </Section>

        <hr className="mt-16 border-line" />

        <h2 className="mt-12 text-[clamp(28px,3vw,44px)] leading-none tracking-[-0.03em]">Privacy Policy</h2>
        <p className="mt-4 text-ink-2">Last updated {UPDATED}</p>

        <Section title="Who we are">
          <p>
            AutomateMe is owned by Olzhas Koishybek (Kazakhstan) and works with a single Instagram account,{" "}
            <a className="link-line" href="https://www.instagram.com/koishybek.o/">@koishybek.o</a>. It replies to comments and
            direct messages and helps people reach the owner on WhatsApp.
          </p>
        </Section>

        <Section title="What data is processed">
          <p>
            When you comment on a post by @koishybek.o or send it a direct message, the app receives through the official Instagram API
            your username, the text of your comment or message and when it was sent. It never receives passwords, contacts or any other
            account data.
          </p>
        </Section>

        <Section title="Why">
          <p>
            Only to reply to you and pass your request to the owner. Direct-message replies are drafted by a language model, which
            receives the conversation text without your username. Data is never sold, never used for advertising and never shared with
            third parties other than these technical services.
          </p>
        </Section>

        <Section title="Retention">
          <p>Conversation history is kept for no longer than 90 days and then deleted.</p>
        </Section>

        <Section title="Deleting your data">
          <p>
            Send the word "DELETE" to @koishybek.o in a direct message or email{" "}
            <a className="link-line" href={`mailto:${site.email}`}>{site.email}</a>. All your messages and comments are removed from the
            app's database within 7 days and we confirm the deletion.
          </p>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
