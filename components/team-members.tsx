
export interface TeamLeader {
    id: string;
    name: string;
    avatar: string;
    initials: string;
    email: string;
    phone: string;
}

// Mock team leader data
export const teamLeaders: TeamLeader[] = [
    { id: 'leader1', name: 'Alice Johnson', avatar: 'https://placehold.co/40x40.png', initials: 'AJ', email: 'alice.j@example.com', phone: '+1 234-567-8901' },
    { id: 'leader2', name: 'Bob Williams', avatar: 'https://placehold.co/40x40.png', initials: 'BW', email: 'bob.w@example.com', phone: '+1 345-678-9012' },
    { id: 'leader3', name: 'Charlie Brown', avatar: 'https://placehold.co/40x40.png', initials: 'CB', email: 'charlie.b@example.com', phone: '+1 456-789-0123' },
    { id: 'leader4', name: 'David Green', avatar: 'https://placehold.co/40x40.png', initials: 'DG', email: 'david.g@example.com', phone: '+1 567-890-1234' },
    { id: 'leader5', name: 'Eve Black', avatar: 'https://placehold.co/40x40.png', initials: 'EB', email: 'eve.b@example.com', phone: '+1 678-901-2345' },
];
