export type IContact = {
  _id: string;
  title: string;
  description?: string;
  email: string;
  phone: string;
  address: string;
  fax?: string;
  chiefEditor: string;
  editor: string;
  publisher: string;
  socials: {
    icon: string;
    url: string;
  }[];
};
