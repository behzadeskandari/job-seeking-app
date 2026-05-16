export interface ISoftDeletable
{
     isActive? :boolean
     dateModified? :Date
}

export interface IBaseEntity extends ISoftDeletable
{
    id :number
    dateCreated? :Date

}
