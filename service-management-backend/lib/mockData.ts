export const campuses = [
    { id: '1', name: 'Main Campus' },
    { id: '2', name: 'City Center' },
    { id: '3', name: 'West Wing' },
];

export const departments = [
    { id: '1', name: 'IT Support', head: 'John Smith' },
    { id: '2', name: 'Facilities', head: 'Jane Doe' },
    { id: '3', name: 'Human Resources', head: 'Robert Brown' },
    { id: '4', name: 'Finances', head: 'Alice White' },
];

export const serviceTypes = [
    { id: '1', name: 'Software Installation', deptId: '1' },
    { id: '2', name: 'Hardware Repair', deptId: '1' },
    { id: '3', name: 'Plumbing', deptId: '2' },
    { id: '4', name: 'Electrician', deptId: '2' },
    { id: '5', name: 'Recruitment', deptId: '3' },
];

export const statuses = [
    { id: 'open', label: 'Open', color: 'blue' },
    { id: 'pending', label: 'Pending', color: 'yellow' },
    { id: 'resolved', label: 'Resolved', color: 'green' },
    { id: 'closed', label: 'Closed', color: 'gray' },
];

export const users = [
    { id: '1', name: 'Alice Requestor', email: 'alice@example.com', role: 'REQUESTOR', campusId: '1' },
    { id: '2', name: 'Bob Technician', email: 'bob@example.com', role: 'TECHNICIAN', deptId: '1' },
    { id: '3', name: 'Charlie HOD', email: 'charlie@example.com', role: 'HOD', deptId: '1' },
];

export const serviceRequests = [
    {
        id: 'REQ001',
        title: 'Monitor not working',
        description: 'My second monitor is not receiving power.',
        status: 'open',
        priority: 'High',
        requestorId: '1',
        deptId: '1',
        serviceTypeId: '2',
        createdAt: '2023-10-20T10:00:00Z',
        updatedAt: '2023-10-20T10:00:00Z',
    },
    {
        id: 'REQ002',
        title: 'Need Adobe Suite installed',
        description: 'Requesting installation of Adobe Creative Cloud for design work.',
        status: 'pending',
        priority: 'Medium',
        requestorId: '1',
        deptId: '1',
        serviceTypeId: '1',
        createdAt: '2023-10-19T14:30:00Z',
        updatedAt: '2023-10-20T09:00:00Z',
    },
    {
        id: 'REQ003',
        title: 'Leaking faucet in Room 402',
        description: 'The faucet in the breakroom is leaking constantly.',
        status: 'resolved',
        priority: 'Low',
        requestorId: '1',
        deptId: '2',
        serviceTypeId: '3',
        createdAt: '2023-10-18T08:15:00Z',
        updatedAt: '2023-10-19T16:45:00Z',
    },
];

export const activities = [
    { id: '1', requestId: 'REQ001', type: 'COMMENT', user: 'Alice Requestor', message: 'Any update on this?', timestamp: '2023-10-20T11:00:00Z' },
    { id: '2', requestId: 'REQ001', type: 'STATUS_CHANGE', user: 'System', message: 'Status changed to Open', timestamp: '2023-10-20T10:00:00Z' },
];
