---
tags: [note, operations]
title: VCF notes
description: Notes about the topology and components of VMware Cloud Foundation. They cover the VCF Installer, private cloud, fleets and instances, VCF Operations and Automation, SDDC Manager, vSphere, Supervisor, NSX, licensing, the differences between VCF 5 and 9, and virtual private clouds.
created: 2026-09-15T15:49:31+02:00
updated: 2026-09-15T16:11:28+02:00
---

Various notes about VMware Cloud Foundation topology.

## VCF Installer

VCF Installer (also part of the VCF SDK) is an appliance that provides automated deployment and configuration for VCF components.

The VCF Installer can deploy VCF or VVF components, migrate or adopt existing vSphere infrastructure to a VCF or VVF platform, manage binaries and patches, updates, deploy and configure new, or join existing, VCF Operations instances, support vSAN, VMFS-FC, NFSv3 storage for the primary VCF domain, manage JSON-based deployment specification files.

## VCF Private Cloud

A VCF Private cloud contains one or more VCF Fleets. A Fleet is a VCF Operations instance, plus a VCF Automation instance, and one or more so-called "VCF Instances". A VCF Instance contains a Management Domain and (optionally) one or more Workload Domains.

  * **VCF Private Cloud**: Part of the customer’s enterprise private cloud infrastructure that is managed by a single automated deployment;
  * **VCF Fleet**: Environment that is managed by a single set of fleet-level management components (VCF Operations and VCF Automation);
  * **VCF Instance**: Contains a management domain and, optionally, one or more workload domains;
  * **Management Domain**: Includes all the infrastructure components necessary to deploy, manage, and monitor the entire VCF instance;
  * **Workload Domain**: Runs customer workloads such as virtual machines or containers;
  * **Region**: Geographical area that includes one or more data centers;
  * **Availability Zone**: Represents a fault domain in the private cloud;

## VCF Fleet and Instance

In its simplest form contains a single VCF Instance with VCF Operations and VCF Automation for management. Management components are VCF Operations, VCF Operations Fleet Management, VCF Operations Collector and VCF Automation. VCF Instance components are SDDC Manager, NSX Manager, vCenter and individual ESX hosts. Usually the first vCenter cluster within a management domain contains these management components.

## VCF Operations

The VCF Operations layer includes: 

  * **SDDC Manager**: Provides API access to VCF (note that older versions of SDDC manager had a GUI, this is no longer the case, as this is now part of VCF Operations)
  * **VCF Operations Appliance**: The administrative console for the entire VCF environment
  * **VCF Operations Collector**: Also known as the "Cloud Proxy Appliance", collects inventory, capacity, and performance data of VCF components
  * **VCF Operations Fleet Management**: Configures VCF single-sign-on, certificate and password management, licencing and lifecycle management

## VCF Automation

VCF Automation offers a cloud consumption experience, with consistent operations and governance. It enables self-service consumption of VCF hosted infrastructure. Each VCF Automation appliance includes a Kubernetes-based platform which is used to host the containerized VCF Automation components.

## SDDC Manager

In older versions of VCF, SDDC Manager was the main GUI for managing a VCF environment. In VCF 9 and higher, VCF Operations has taken that role. However, SDDC Manager still provides the following functionality (through/together-with VCF Operations):

  * Lifecycle management for ESX, vCenter and NSX
  * Deployment of (customer) workload domains
  * Import of vCenter instances as workload domains
  * Configuration of vSAN stretched clusters
  * Automated certificate and password management

## vSphere

Essentially vCenter, which manages one or more ESX hosts and a Platform Services Controller (which is an instance embedded in vCenter to provides common services such as single-sign-on, license services, and a certificate authority).

## vSphere Supervisor

Also known as "Workload Management", enables Kubernetes interaction with a vSphere platform. When enabled on a vSphere cluster, vSphere Supervisor provides the capability to deploy VMs using the VM Service, to run Kubernetes workloads directly on ESX hosts, and to create upstream Kubernetes clusters within dedicated resource pools.

## NSX

Virtualized network component of VCF/vSphere.

## Licensing

Licensing your environment is handled by using a VCF Operations instance and the VMware Cloud Foundation Business Services console (vcf.broadcom.com). Subscription-based license files replace the use of the 25-character license keys. 

## Comparison of VCF 5 and VCF 9 components

If you're familiar with VCF 5, the following table maps components of version 5 to their equivalents in version 9:

| VCF 5.x Component                                     | VCF 9.0 Component               |
| ----------------------------------------------------- | ------------------------------- |
| VMware Cloud Builder                                  | VCF Installer                   |
| SDDC Manager                                          | SDDC Manager                    |
| VMware Aria Operations                                | VCF Operations                  |
| VMware Aria Operations for Logs                       | VCF Operations for Logs         |
| VMware Aria Operations for Networks                   | VCF Operations for Networks     |
| VMware Aria Lifecycle                                 | VCF Operations Fleet Management |
| Workspace ONE Access                                  | -                               |
| Identity Manager (vIDM)                               | VCF Identity Broker             |
| VMware HCX                                            | VCF Operations HCX              |
| VMware Aria Automation                                | VCF Automation                  |
| VMware Aria Automation Orchestrator                   | VCF Operations Orchestrator     |
| VMware Cloud Director                                 | VCF Automation                  |
| VMware vSphere with Tanzu / VMware IaaS control plane | vSphere Supervisor              |

## Virtual private clouds (VPCs)

VCF 9 provides a consistent networking consumption model that is based on Virtual Private Clouds (VPCs) and Transit Gateways (TGW). This model is natively multi-tenant and can be used not only from NSX, but also from VCF (from vCenter, VCF Automation, and monitored from VCF Operations). It aims to provide a standardised, simple, and powerful Cloud networking experience not only to the network administrators but to all cloud users from VCF.
