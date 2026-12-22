import React, { useState, useCallback } from 'react';
import Card from '../components/lab12/Card';
import UIButton from '../components/lab12/Button';
import Modal from '../components/lab12/Modal';
import Layout from '../components/lab12/Layout';
import { Tabs } from '../components/lab12/Tabs';
import { Toggle } from '../components/lab12/Toggle';
import DataLoader from '../components/lab12/DataLoader';
import { withLoading } from '../components/lab12/withLoading';
import { Accordion } from '../components/lab12/Accordion';

function SimpleUserList({ users }) {
  return (
    <ul style={{ margin: 0, paddingLeft: '20px' }}>
      {users.map((u) => (
        <li key={u.id}>{u.name} — {u.email}</li>
      ))}
    </ul>
  );
}

const UserListWithLoading = withLoading(SimpleUserList);

export default function PatternsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hocLoading, setHocLoading] = useState(false);
  const [multiAccordion, setMultiAccordion] = useState(false);

  const fetchPreviewUsers = useCallback(async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/users?_limit=3');
    if (!res.ok) throw new Error('Ошибка API');
    return res.json();
  }, []);

  return (
    <div className="container" style={{ maxWidth: '1000px', margin: '0 auto', padding: '20px', color: '#fff', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <h1>UI Components Library & Patterns (Lab 12)</h1>

      {/* 1. Card + Button + Modal */}
      <Card title="1. Card, Button & Modal (Composition + children)" size="large">
        <p>Универсальная карточка принимает любой JSX внутрь через children.</p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <UIButton variant="primary" onClick={() => setIsModalOpen(true)}>Открыть Modal</UIButton>
          <UIButton variant="secondary">Secondary</UIButton>
          <UIButton variant="danger">Danger</UIButton>
          <UIButton disabled>Disabled</UIButton>
        </div>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <h2>Подтверждение действия</h2>
          <p>Контент этого модального окна передан снаружи через children.</p>
        </Modal>
      </Card>

      {/* 2. Layout */}
      <Card title="2. Layout Pattern">
        <Layout
          header={<strong>CinemaPace Admin Header</strong>}
          sidebar={<div>Меню:<br />• Сеансы<br />• Билеты</div>}
          footer="CinemaPace Footer © 2026"
        >
          Основной контент внутри Layout (children).
        </Layout>
      </Card>

      {/* 3. Compound Components: Tabs & Toggle */}
      <Card title="3. Compound Components (Tabs & Toggle)">
        <Tabs>
          <Tabs.List>
            <Tabs.Tab>Profile</Tabs.Tab>
            <Tabs.Tab>Settings</Tabs.Tab>
            <Tabs.Tab>Orders</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panels>
            <Tabs.Panel>Профиль зрителя CinemaPace</Tabs.Panel>
            <Tabs.Panel>Настройки уведомлений и качества видео</Tabs.Panel>
            <Tabs.Panel>История купленных билетов</Tabs.Panel>
          </Tabs.Panels>
        </Tabs>

        <div style={{ marginTop: '16px' }}>
          <Toggle>
            <Toggle.Button>Показать дополнительную информацию</Toggle.Button>
            <Toggle.Content>Скрытый блок, управляемый через Toggle Context.</Toggle.Content>
          </Toggle>
        </div>
      </Card>

      {/* 4. Render Props & HOC */}
      <Card title="4. Render Props (DataLoader) & HOC (withLoading)">
        <h4>DataLoader (Render Props):</h4>
        <DataLoader loadData={fetchPreviewUsers}>
          {(data, loading, error) => {
            if (loading) return <p>Загрузка через DataLoader...</p>;
            if (error) return <p style={{ color: '#ff6b6b' }}>{error}</p>;
            return <SimpleUserList users={data} />;
          }}
        </DataLoader>

        <h4 style={{ marginTop: '16px' }}>withLoading (Higher-Order Component):</h4>
        <UIButton variant="secondary" onClick={() => setHocLoading((p) => !p)}>
          Переключить isLoading ({hocLoading ? 'true' : 'false'})
        </UIButton>
        <div style={{ marginTop: '10px' }}>
          <UserListWithLoading
            isLoading={hocLoading}
            users={[{ id: 1, name: 'Зритель VIP', email: 'vip@cinemapace.kz' }]}
          />
        </div>
      </Card>

      {/* 5. Дополнительное задание: Accordion */}
      <Card title="5. Accordion (Доп. задание: одиночный / множественный режим)">
        <div style={{ marginBottom: '12px' }}>
          <UIButton variant="secondary" onClick={() => setMultiAccordion((p) => !p)}>
            Режим: {multiAccordion ? 'Открывать несколько' : 'Только один элемент'}
          </UIButton>
        </div>
        <Accordion multiple={multiAccordion}>
          <Accordion.Item>
            <Accordion.Title>What is React?</Accordion.Title>
            <Accordion.Content>React is a JavaScript library for building user interfaces.</Accordion.Content>
          </Accordion.Item>
          <Accordion.Item>
            <Accordion.Title>What are Compound Components?</Accordion.Title>
            <Accordion.Content>Components that work together sharing implicit state via React Context.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      </Card>
    </div>
  );
}